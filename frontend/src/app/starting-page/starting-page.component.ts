import { Component } from '@angular/core';
import { Job } from '../models/job';
import { JobPrivateService } from '../services/job-private.service';
import { JobRestaurantService } from '../services/job-restaurant.service';
import { UserService } from '../services/user.service';
import { FirmService } from '../services/firm.service';
import { Firm } from '../models/firm';
import { User } from '../models/user';

@Component({
  selector: 'app-starting-page',
  templateUrl: './starting-page.component.html',
  styleUrls: ['./starting-page.component.css']
})
export class StartingPageComponent {
  jobs: Job[] = []
  jobs_finished: Job[] = []
  firms: Firm[] = []
  users: User[] = []
  owners: number = 0
  decorators: number = 0
  scheduled_jobs_24: number = 0
  scheduled_jobs_7: number = 0
  scheduled_jobs_30: number = 0
  sortNameDir: number = 1
  sortAddressDir: number = 1
  search_name: string = ""
  search_address: string = ""
  path: string = "http://localhost:4000/gallery/"
  image1: string = ""
  image2: string = ""
  image3: string = ""

  constructor(private jobPS: JobPrivateService, private jobRS: JobRestaurantService, private userS: UserService, 
    private firmS: FirmService
  ) { }

  ngOnInit(){
    this.jobs = []
    this.jobs_finished = []
    this.firms = []
    this.users = []

    this.jobPS.getAll().subscribe(jobs_p => {
      jobs_p.forEach(job => {
        this.jobs.push(job)
        if(job.finished){
          this.jobs_finished.push(job)
        }
      })

      this.jobRS.getAll().subscribe(jobs_r => {
        jobs_r.forEach(job => {
          this.jobs.push(job)
          if(job.finished){
            this.jobs_finished.push(job)
          }
        })

        for(let ext of ['.png', '.jpg', '.jpeg']){
          let img = new Image()
          let correct_path = this.path + this.jobs_finished[0]._id + ext
          img.src = correct_path
          
          img.onload = () => {
            this.image1 = correct_path
          }
        }

        for(let ext of ['.png', '.jpg', '.jpeg']){
          let img = new Image()
          let correct_path = this.path + this.jobs_finished[1]._id + ext
          img.src = correct_path
          
          img.onload = () => {
            this.image2 = correct_path
          }
        }

        for(let ext of ['.png', '.jpg', '.jpeg']){
          let img = new Image()
          let correct_path = this.path + this.jobs_finished[2]._id + ext
          img.src = correct_path
          
          img.onload = () => {
            this.image3 = correct_path
          }
        }
        this.jobNumber()
      })
    })

    this.firmS.getAllSearch('', '').subscribe(data => {
      this.firms = data
    })

    this.userS.getAll().subscribe(data => {
      data.forEach(usr => {
        if(usr.type == "Owner"){
          this.owners += 1
        } else if(usr.type == "Decorator"){
          this.decorators += 1
        }

        this.users.push(usr)
      })
    })

  }

  jobNumber(){
    let date_end = new Date()

    let date_start_24 = new Date()
    date_start_24.setDate(date_start_24.getDate() - 1)

    let date_start_7 = new Date()
    date_start_7.setDate(date_start_7.getDate() - 7)

    let date_start_30 = new Date()
    date_start_30.setDate(date_start_30.getDate() - 30)

    console.log(date_start_24, date_start_7, date_start_30);
    

    this.jobs.forEach(job => {
      let sch_date = new Date(job.schedule_date)

      if(sch_date > date_start_24 && sch_date < date_end){
        this.scheduled_jobs_24 += 1
      } if(sch_date > date_start_7 && sch_date < date_end){
        this.scheduled_jobs_7 += 1
      } if(sch_date > date_start_30 && sch_date < date_end){
        this.scheduled_jobs_30 += 1
      }
    })
  }

  sortByName(){

    if(this.sortNameDir > 0){
      this.firms = this.firms.sort((a, b) => {
        let nameA = a.name.toLowerCase()
        let nameB = b.name.toLowerCase()
        return nameA < nameB ? -1 : 1 
      })
    } else {
      this.firms = this.firms.sort((a, b) => {
        let nameA = a.name.toLowerCase()
        let nameB = b.name.toLowerCase()
        return nameA < nameB ? 1 : -1 
      })
    }

    this.sortNameDir *= -1
  }

  sortByAddress(){
    if(this.sortAddressDir > 0){
      this.firms = this.firms.sort((a, b) => {
        let addA = a.address.toLowerCase()
        let addB = b.address.toLowerCase()
        return addA < addB ? -1 : 1 
      })
    } else {
      this.firms = this.firms.sort((a, b) => {
        let addA = a.address.toLowerCase()
        let addB = b.address.toLowerCase()
        return addA < addB ? 1 : -1 
      })
    }

    this.sortAddressDir *= -1
    
  }

  search(){
    this.firmS.getAllSearch(this.search_name, this.search_address).subscribe(data => {
      if(data) this.firms = data
    })
  }

  getFirstAndLastName(username: string){
    let full_name = ""
    let found: User | undefined = this.users.find(usr => usr.username == username)
    if(found){
      full_name += found.name + ' ' + found.surname
    }
    return full_name
  }

}
