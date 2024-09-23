import { Component } from '@angular/core';
import { User } from '../models/user';
import { JobPrivateService } from '../services/job-private.service';
import { JobRestaurantService } from '../services/job-restaurant.service';
import { Job } from '../models/job';
import { MaintenanceService } from '../services/maintenance.service';
import { Maintenance } from '../models/maintenance';
import { FirmService } from '../services/firm.service';

@Component({
  selector: 'app-maintenance-page',
  templateUrl: './maintenance-page.component.html',
  styleUrls: ['./maintenance-page.component.css']
})
export class MaintenancePageComponent {

  logged: User = new User()

  jobs: Job[] = []
  jobs_finished: Job[] = []
  jobs_under_maintenance: Job[] = []
  show_success: boolean = false
  released_jobs: Job[] = []
  anual_leave_start: Date = new Date
  anual_leave_end: Date = new Date
  message: string = ""

  constructor(private jobPS: JobPrivateService, private jobRS: JobRestaurantService, private mainS: MaintenanceService,
    private firmS: FirmService
  ) { }

  ngOnInit(){
    this.jobs = []
    this.jobs_finished = []
    this.jobs_under_maintenance = []
    this.released_jobs = []
    let today = new Date()

    let x =  localStorage.getItem("logged")
    if(x) this.logged = JSON.parse(x)
    
    this.jobPS.getAll().subscribe(jobsP => {
      jobsP.forEach(job_p => {
        job_p.type = "private"
        if(job_p.requested == this.logged.username) this.jobs.push(job_p)
      })
      this.jobRS.getAll().subscribe(jobsR => {
        jobsR.forEach(job => {
          job.type = "restaurant"
          if(job.requested == this.logged.username) this.jobs.push(job)
        })
        
        this.jobs.forEach(job => {
          if(job.finished == true && !job.maintenance){
            this.jobs_finished.push(job)
          }else if(job.finished && job.maintenance){
            this.jobs_under_maintenance.push(job)
            this.mainS.getByJobId(job._id).subscribe(req => {
              let planned_finish_date = new Date(req.planned_finish)
              if(today > planned_finish_date){
                if(job.type == "private"){
                  this.jobPS.setMaintenance(job._id, false).subscribe(data => {
                    // job.maintenance = false
                    // this.jobs_finished.push(job)
                    this.ngOnInit()
                  })
                } else {
                  this.jobRS.setMaintenance(job._id, false).subscribe(data => {
                    // job.maintenance = false
                    // this.jobs_finished.push(job)
                    this.ngOnInit()
                  })
                }
              }
            })
          }
        })        
      })
    })
  }

  request(job: Job){
    let request_date = new Date()
    let request_date_string = ""
    request_date_string = request_date.getFullYear() + '-' + ((request_date.getMonth() + 1 < 10) ? '0' : '') + 
                          (request_date.getMonth() + 1) + '-' + 
                          ((request_date.getDate() < 10) ? '0' : '') + request_date.getDate() + ' ' + 
                          ((request_date.getHours() < 10) ? '0' : '') + request_date.getHours() + ':' +
                          ((request_date.getMinutes() < 10) ? '0' : '') + request_date.getMinutes()

    this.firmS.getAllSearch(job.firm, '').subscribe(data => {

      this.anual_leave_start = new Date(data[0].anual_leave.split(' ')[0])
      this.anual_leave_end = new Date(data[0].anual_leave.split(' ')[1])
      if(request_date >= this.anual_leave_start && request_date <= this.anual_leave_end){
        this.message = "The firm is on an anual leave at this time"
      } else {
        this.message = ""

        this.mainS.addNew(job.firm, request_date_string, this.logged.username, job._id, job.type).subscribe(data => {
          console.log(data);
    
          if(job.type == "private"){
            this.jobPS.setMaintenance(job._id, true).subscribe(data => {
              console.log(data);
    
              this.show_success = true
              setTimeout(() => {
                this.show_success = false
                this.ngOnInit()
              }, 4000);
            })
          } else {
            this.jobRS.setMaintenance(job._id, true).subscribe(data => {
              console.log(data);
    
              this.show_success = true
              setTimeout(() => {
                this.show_success = false
                this.ngOnInit()
              }, 4000);
            })
          }
    
        })
      }
    })
  }

  maintenanceAvailable(job: Job){
    let today = new Date()
    let finished_date_6m = new Date(job.job_finished_date)
    finished_date_6m.setMonth(finished_date_6m.getMonth() + 6)
    
    return today > finished_date_6m
  }

}
