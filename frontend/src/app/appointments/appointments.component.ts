import { Component } from '@angular/core';
import { User } from '../models/user';
import { Job } from '../models/job';
import { JobPrivateService } from '../services/job-private.service';
import { JobRestaurantService } from '../services/job-restaurant.service';
import { ClickEvent } from 'angular-star-rating';
import { FirmService } from '../services/firm.service';

@Component({
  selector: 'app-appointments',
  templateUrl: './appointments.component.html',
  styleUrls: ['./appointments.component.css']
})
export class AppointmentsComponent {

  logged: User = new User()
  jobs: Job[] = []
  jobs_finished: Job[] = []
  jobs_ongoing: Job[] = []
  open_index: number = -1

  comment: string = ""
  rating: number = -1

  constructor(private jobPS: JobPrivateService, private jobRS: JobRestaurantService, private firmS: FirmService) { }

  ngOnInit(){

    this.jobs = []
    this.jobs_finished = []
    this.jobs_ongoing = []
    this.open_index = -1
    this.comment = ""
    this.rating = -1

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
          if(job.finished == false){
            this.jobs_ongoing.push(job)
          } else {
            this.jobs_finished.push(job)
          }
        })        

        this.jobs_finished.sort((a: Job, b: Job): number => {
          let a_date = new Date(a.job_date)
          let b_date = new Date(b.job_date)

          return a_date < b_date ? 1 : -1
        })

      })
    })
  }

  toggle(index: number){
    this.open_index = index
    this.rating = -1
    this.comment = ""
  }

  submit(job: Job){
    if(job.type == "private"){
      this.jobPS.newCommentRating(job._id, this.comment, this.rating).subscribe(() => {
        this.firmS.addComment(job.firm, this.comment).subscribe(() => {

          let sum = 0
          let cnt = 0
          this.jobs_finished.forEach(job_finished => {
            if(job_finished.firm == job.firm && job_finished.rating != -1){
              sum += this.rating
              cnt += 1
            }
          })
          console.log(sum / cnt);
          
          this.firmS.setRating(job.firm, sum/cnt).subscribe(() => {

            //this.ngOnInit()
          })
        })
        
      })
    } else if(job.type == "restaurant"){
      this.jobRS.newCommentRating(job._id, this.comment, this.rating).subscribe(() => {
        this.firmS.addComment(job.firm, this.comment).subscribe(() => {

          let sum = 0
          let cnt = 0
          this.jobs_finished.forEach(job_finished => {
            if(job_finished.firm == job.firm && job_finished.rating != -1){
              sum += job_finished.rating
              cnt += 1              
            }
          })

          sum += this.rating
          cnt += 1
          
          this.firmS.setRating(job.firm, sum/cnt).subscribe(() => {

            this.ngOnInit()
          })
        })
      })
    }
    
  }

  ratingChange($event: ClickEvent){
    this.rating = $event.rating
  }

  cancelAvailable(job: Job){
    let today = new Date()
    let test_date = new Date(job.job_date)
    let day_millis = 24 * 60 * 60 * 1000        

    return (test_date.getTime() - today.getTime()) > day_millis


  }

  cancel(job: Job){
    if(job.type == "private"){
      this.jobPS.delete(job._id).subscribe(data => {
        console.log(data);
        
        this.ngOnInit()
      })
    } else if(job.type == "restaurant"){
      this.jobRS.delete(job._id).subscribe(data => {
        console.log(data);
        
        this.ngOnInit()
      })
    }
  }

}
