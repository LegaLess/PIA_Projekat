import { Component } from '@angular/core';
import { User } from '../models/user';
import { MaintenanceService } from '../services/maintenance.service';
import { Maintenance } from '../models/maintenance';
import { Firm } from '../models/firm';
import { FirmService } from '../services/firm.service';
import { DeclineService } from '../services/decline.service';
import { Decline } from '../models/decline';
import { JobPrivateService } from '../services/job-private.service';
import { JobRestaurantService } from '../services/job-restaurant.service';

@Component({
  selector: 'app-maintenance-decorator',
  templateUrl: './maintenance-decorator.component.html',
  styleUrls: ['./maintenance-decorator.component.css']
})
export class MaintenanceDecoratorComponent {

  logged: User = new User()
  my_firm: Firm = new Firm()
  maintenance_requests: Maintenance[] = []
  declines: Decline[] = []
  req_fin_date_bool: boolean = false
  req_fin_date: Date = new Date()
  req_fin_time_bool: boolean = false
  req_fin_time: Date = new Date()
  open_index: number = -1

  constructor(private maintS: MaintenanceService, private firmS: FirmService, private decS: DeclineService, 
    private jobPS: JobPrivateService, private jobRS: JobRestaurantService
  ) { }

  ngOnInit(){
    this.maintenance_requests = []
    this.declines = []
    this.req_fin_date = new Date()
    this.req_fin_date_bool = false
    this.req_fin_time = new Date()
    this.req_fin_time_bool = false
    this.open_index = -1
    
    let x = localStorage.getItem("logged")
    if(x) this.logged = JSON.parse(x)

    this.decS.getAll().subscribe(data => {
      this.declines = data

      this.firmS.getAllSearch('', '').subscribe(data => {
        data.forEach(firm => {
          if(firm.employed.includes(this.logged.username)){
            this.my_firm = firm
          }
        })
  
        this.maintS.getAll().subscribe(data => {
          data.forEach(req => {
            if(req.firm == this.my_firm.name && !this.maint_declined(req) && req.accepted_by == ""){
              this.maintenance_requests.push(req)
            }
          })
        })
      })
    })

  }
  
  toggle(index: number){
    this.open_index = index
    this.req_fin_date = new Date()
    this.req_fin_time = new Date()

  }

  decline(req: Maintenance){
    this.decS.addNew(this.logged.username, "", req._id, "").subscribe(data => {
      console.log(data);
      this.ngOnInit()
    })
  }

  maint_declined(req: Maintenance){
    let found = false
    this.declines.forEach(decline => {
      if(decline.declined_by == this.logged.username && decline.maintenance_id == req._id){
        found = true
      }
    })

    return found
  }

  dateChange(){
    this.req_fin_date_bool = true
  }

  timeChange(){
    this.req_fin_time_bool = true
  }

  submit(req: Maintenance){
    let req_date_string = this.req_fin_date.toString() + ' ' + this.req_fin_time.toString()

    this.maintS.accept(req._id, req_date_string, this.logged.username).subscribe(data => {
      // console.log(data);
      
      if(req.job_type == "private"){
        this.jobPS.setFinishedDate(req.job_id, req_date_string).subscribe(data => {
          
          this.ngOnInit()
        })
      } else {
        this.jobRS.setFinishedDate(req.job_id, req_date_string).subscribe(data => {
          console.log(data);
          
          this.ngOnInit()
        })
      }
    })
  }

}
