import { Component } from '@angular/core';
import { User } from '../models/user';
import { FirmService } from '../services/firm.service';
import { Firm } from '../models/firm';
import { Maintenance } from '../models/maintenance';
import { MaintenanceService } from '../services/maintenance.service';
import { Job } from '../models/job';
import { JobPrivateService } from '../services/job-private.service';
import { JobRestaurantService } from '../services/job-restaurant.service';
import { DeclineService } from '../services/decline.service';
import { Decline } from '../models/decline';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-appointments-decorator',
  templateUrl: './appointments-decorator.component.html',
  styleUrls: ['./appointments-decorator.component.css']
})
export class AppointmentsDecoratorComponent {

  logged: User = new User()
  my_firm: Firm = new Firm()
  jobs: Job[] = []
  comment: string = ""
  open_index_all: number = -1
  open_index_my: number = -1
  message: string = ""
  declines: Decline[] = []
  jobs_acc: Job[] = []
  garden_picture: File | null = null

  constructor(private firmS: FirmService, private jobPS: JobPrivateService, private jobRS: JobRestaurantService, 
    private declineS: DeclineService, private userS: UserService) { }

  ngOnInit(){
    this.jobs = []
    this.declines = []
    this.jobs_acc = []
    this.garden_picture = null
    this.message = ""
    this.open_index_all = -1
    this.open_index_my = -1
    this.comment = ""

    let x = localStorage.getItem('logged')
    if(x) this.logged = JSON.parse(x)

      console.log(this.logged.blocked);
      
      
    this.firmS.getAllSearch('', '').subscribe(data => {
      data.forEach(firm => {
        if(firm.employed.includes(this.logged.username)){
          this.my_firm = firm
        }
      })
      
      this.declineS.getAll().subscribe(data => {
        this.declines = data

        this.jobPS.getAll().subscribe(jobsP => {
          jobsP.forEach(job_p => {
            job_p.type = "private"
            if(job_p.firm == this.my_firm.name && !job_p.finished && 
              job_p.accepted_by == "" && !this.job_declined(job_p)) this.jobs.push(job_p)
            else if(job_p.firm == this.my_firm.name && !job_p.finished && 
              job_p.accepted_by == this.logged.username && !this.job_declined(job_p)) {
                this.jobs_acc.push(job_p)
              }
          })
          this.jobRS.getAll().subscribe(jobsR => {
            jobsR.forEach(job => {
              job.type = "restaurant"
              if(job.firm == this.my_firm.name && !job.finished && 
                job.accepted_by == "" && !this.job_declined(job)) this.jobs.push(job)
              else if(job.firm == this.my_firm.name && !job.finished && 
                job.accepted_by == this.logged.username && !this.job_declined(job)) this.jobs_acc.push(job)
            })    
            

            this.jobs.sort((a: Job, b: Job): number => {
              let a_date = new Date(a.job_date)
              let b_date = new Date(b.job_date)
    
              return a_date < b_date ? 1 : -1
            })
  
          })
        })
      })
    })

  }

  accept(job: Job){
    if(job.type == "private"){
      this.jobPS.accept(this.logged.username, job._id).subscribe(data => {
        this.ngOnInit()
        
      })
    } else if(job.type == "restaurant"){
      this.jobRS.accept(this.logged.username, job._id).subscribe(data => {
        this.ngOnInit()
        
      })
    }
  }

  submit(job: Job){
    if(this.comment == ""){
      this.message = "Comment is required."
    } else {
      this.message = ""
      this.declineS.addNew(this.logged.username, job._id, "", this.comment).subscribe(data => {
        this.ngOnInit()
        
      })
    }
  }

  toggle(ind: number){
    this.open_index_all = ind
    this.comment = ""
  }

  job_declined(job: Job){
    let found = false
    this.declines.forEach(decline => {
      if(decline.declined_by == this.logged.username && decline.job_id == job._id){
        found = true
      }
    })

    return found
  }

  photo_needed(job: Job){
    let today = new Date()
    let date_finished = new Date(job.job_finished_date)

    return today > date_finished
  }

  toggle_my(ind: number){
    this.open_index_my = ind
  }


  fileSelected(event: any){
    if (event.target.files && event.target.files.length > 0) {
      this.garden_picture = event.target.files[0]; 
    }
  }

  confirm_garden_picture(job_id: string, type: string){
    let gardenImageFormData = new FormData()
    if(this.garden_picture){
      gardenImageFormData.append('garden_image', this.garden_picture, job_id + this.garden_picture.name.slice(this.garden_picture.name.length-4)) 
      this.userS.gardenImageUpload(gardenImageFormData).subscribe(data => {
        console.log(data);
        if(type == "private"){
          this.jobPS.setFinished(job_id, true).subscribe(data => {
            this.ngOnInit()
            
          })
        } else {
          this.jobRS.setFinished(job_id, true).subscribe(data => {
            this.ngOnInit()
            
          })
        }
      })
    } else {
      this.message = "You need to upload a photo of the garden first."
    }
  }
  
}
