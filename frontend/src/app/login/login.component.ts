import { Component } from '@angular/core';
import { UserService } from '../services/user.service';
import { Router } from '@angular/router';
import CryptoES from 'crypto-es';
import { JobPrivateService } from '../services/job-private.service';
import { JobRestaurantService } from '../services/job-restaurant.service';
import { FirmService } from '../services/firm.service';
import { Firm } from '../models/firm';
import { Job } from '../models/job';
import { Decline } from '../models/decline';
import { DeclineService } from '../services/decline.service';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  
  username: string = ""
  password: string = ""
  message: string = ""
  my_firm: Firm = new Firm()
  declines: Decline[] = []

  constructor(private userServis: UserService, private router: Router, private jobPS: JobPrivateService, 
    private jobRS: JobRestaurantService, private firmS: FirmService, private declineS: DeclineService
  ) { }

  login(){
    if(this.username == "" || this.password == ""){
      this.message = "You need to enter both username and password!"
    } else {
      this.password = CryptoES.SHA256(this.password).toString()
      this.userServis.login(this.username, this.password).subscribe(usr => {
        if(usr){
          if(!usr.active){
            this.message = "Your account has been deactivated by admin"
            this.username = ""
            this.password = ""
          } else {
            if(usr.type == "Owner") {
              this.message = ""
              // this.router.navigate(['owner'])
              localStorage.setItem("logged", JSON.stringify(usr))
              this.router.navigate(['profile'])
            }
            else if(usr.type == "Decorator") {
              this.message = ""
              
              this.firmS.getAllSearch('', '').subscribe(data => {
                data.forEach(firm => {
                  if(firm.employed.includes(usr.username)){
                    this.my_firm = firm
                  }
                })
                
                this.declineS.getAll().subscribe(data => {
                  this.declines = data
                  
                  this.jobPS.getAll().subscribe(jobsP => {
                    jobsP.forEach(job_p => {
                      job_p.type = "private"
                      if(job_p.firm == this.my_firm.name && !job_p.finished && 
                        job_p.accepted_by == usr.username && !this.job_declined(job_p, usr.username)) {
                          if(this.should_block(job_p)){
                            this.userServis.setBlocked(usr.username, true).subscribe(data => {
                              console.log(data);
                              
                            })
                          }
                        }
                      })
                      this.jobRS.getAll().subscribe(jobsR => {
                        jobsR.forEach(job => {
                          job.type = "restaurant"
                          console.log(this.my_firm);
                          if(job.firm == this.my_firm.name && !job.finished && 
                            job.accepted_by == usr.username && !this.job_declined(job, usr.username)) {
                              if(this.should_block(job)){
                                this.userServis.setBlocked(usr.username, true).subscribe(data => {
                                  
                                })
                              }
                            }
                          })    
                          
                        })
                      })
                    })
                  })
                  
                  localStorage.setItem("logged", JSON.stringify(usr))
                  this.router.navigate(['profile'])
            } else {
              this.message = "Unknown user type"
              this.username = ""
              this.password = ""
            }
          }
        } else {
          this.message = "Didn't find a user in DB"
          this.username = ""
          this.password = ""
        }
      })
    }
  }

  job_declined(job: Job, username: string){
    let found = false
    this.declines.forEach(decline => {
      if(decline.declined_by == username && decline.job_id == job._id){
        found = true
      }
    })

    return found
  }

  should_block(job: Job){
    let today = new Date()
    let check_date = new Date(job.job_finished_date)
    check_date.setDate(check_date.getDate() + 1)

    return check_date < today && job.finished == false

  }

}
