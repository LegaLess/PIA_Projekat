import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { FirmService } from '../services/firm.service';
import { Firm } from '../models/firm';
import { Router } from '@angular/router';
import { JobPrivateService } from '../services/job-private.service';
import { JobRestaurantService } from '../services/job-restaurant.service';
import * as lmap from 'leaflet'
import { User } from '../models/user';

@Component({
  selector: 'app-detailed-firm',
  templateUrl: './detailed-firm.component.html',
  styleUrls: ['./detailed-firm.component.css']
})

export class DetailedFirmComponent implements AfterViewInit {
  @ViewChild('mapT', { static: false }) mapReference!: ElementRef; // Dovlaci div element sa id='map' tek nanon sto se ucitao u DOM
  // ! kaze kompajleru da u trenutku provere greske mapReference nije inicijalizovan ali ce biti
  // Angular garantuje da ce ova promenljiva biti inicijalizovana
  // Ova promenljiva se posle koristi da bi prikazali mapu

  firm: Firm = new Firm()
  logged: User = new User()
  firm_loaded: boolean = false
  today: Date = new Date()
  step: number = 0
  // step: number = 2
  job_date: Date = new Date()
  job_date_bool: boolean = false
  job_time: Date = new Date()
  job_time_bool: boolean = false
  garden_size: number = 0
  garden_type: string = ""
  // garden_type: string = "private"
  pool_size: number = 0
  greenery_size: number = 0
  tac_size: number = 0
  fountain_size: number = 0
  n_tables: number = 0
  n_chairs: number = 0
  services_bool: boolean[] = []
  details: string = ""
  message: string = ""
  show_success: boolean = false
  anual_leave_start: Date = new Date()
  anual_leave_end: Date = new Date()

  constructor(private serviceJP: JobPrivateService, private serviceJR: JobRestaurantService, private router: Router) { }

  ngOnInit(){
    let x = localStorage.getItem("selected_firm")
    let y = localStorage.getItem("logged")
    if(x && y) {
      this.firm = JSON.parse(x)
      this.logged = JSON.parse(y)
      this.firm_loaded = true
    }
    this.firm.services.forEach(nes => {
      this.services_bool.push(false)
    })

    this.anual_leave_start = new Date(this.firm.anual_leave.split(' ')[0])
    this.anual_leave_end = new Date(this.firm.anual_leave.split(' ')[1])

  }

  ngAfterViewInit(){
    if(this.firm_loaded){
      this.mapConfig()
    } else {
      console.log('firm not loaded');
      
    }
  }

  halfStar(rating: number){
    return Math.round(rating) > rating
  }

  schedule(){
    this.step += 1
  }

  back(){
    this.step -= 1
  }

  next(){
    let job_proper_date = new Date(parseInt(this.job_date.toString().slice(0, 4)), parseInt(this.job_date.toString().slice(5, 7)) - 1, 
                                  parseInt(this.job_date.toString().slice(8)), parseInt(this.job_time.toString().slice(0, 2)), 
                                  parseInt(this.job_time.toString().slice(3)))
    if((!this.job_date_bool || !this.job_time_bool || this.garden_size <= 0 || this.garden_type == "") && this.step == 1){
      this.message = "You need to fill in all the fields (garden area size can't be negative)"
    } else if(job_proper_date >= this.anual_leave_start && job_proper_date <= this.anual_leave_end){
      this.message = "The firm is on an anual leave at that time"
    } else if(job_proper_date <= this.today){

      this.message = "The job needs to be scheaduled for at least tomorrow"
    } else if((this.pool_size <= 0 || this.greenery_size <= 0 || this.tac_size <= 0) && this.step == 2  && this.garden_type == "private"){
      this.message = "Sizes need to be positive and all are sizes must be filled in"
    } else if(((this.pool_size + this.greenery_size + this.tac_size) != this.garden_size) && this.step == 2 && this.garden_type == "private"){
      this.message = "Sum of all area sizes must equal garden area size"      
    } else if((this.fountain_size <= 0 || this.greenery_size <= 0 || this.n_tables <= 0 || this.n_chairs <= 0) && this.step == 2  && this.garden_type == "restaurant"){
      this.message = "The first four fields must be filled and can't be negative"
    } else {
      this.message = ""   
      this.step += 1
      if(this.step == 3){
        let schedule_date = new Date()
        let schedule_date_string = ""
        schedule_date_string = schedule_date.getFullYear() + '-' + ((schedule_date.getMonth() + 1 < 10) ? '0' : '') + 
                                (schedule_date.getMonth() + 1) + '-' + 
                                ((schedule_date.getDate() < 10) ? '0' : '') + schedule_date.getDate() + ' ' + 
                                ((schedule_date.getHours() < 10) ? '0' : '') + schedule_date.getHours() + ':' +
                                ((schedule_date.getMinutes() < 10) ? '0' : '') + schedule_date.getMinutes()
        
        let job_date_string = ""        
        job_date_string = this.job_date.toString() + ' ' + this.job_time.toString()

        let job_finished_date = new Date(job_date_string)
        job_finished_date.setDate(job_finished_date.getDate() + 2)
        let job_finished_date_string = ""
        job_finished_date_string = job_finished_date.getFullYear() + '-' + ((job_finished_date.getMonth() + 1 < 10) ? '0' : '') + 
                                (job_finished_date.getMonth() + 1) + '-' + 
                                ((job_finished_date.getDate() < 10) ? '0' : '') + job_finished_date.getDate() + ' ' + 
                                ((job_finished_date.getHours() < 10) ? '0' : '') + job_finished_date.getHours() + ':' +
                                ((job_finished_date.getMinutes() < 10) ? '0' : '') + job_finished_date.getMinutes()

        let services_string = ""

        for (let i = 0; i < this.firm.services.length; i++) {
          if(this.services_bool[i]) services_string += this.firm.services[i].service + ','
        }
        if(services_string != "") services_string = services_string.slice(0, -1)
        
        if(this.garden_type == "private"){
          this.serviceJP.addNew(this.firm.name, this.logged.username, schedule_date_string, job_date_string, job_finished_date_string, this.garden_size, this.pool_size, this.greenery_size, 
                                this.tac_size, this.details, services_string, false, -1).subscribe(code => {
              
              this.serviceJP.getMaxId().subscribe(id => {
                let look_data = new FormData()
                let x = localStorage.getItem('garden')
                let look: any
                if(x) look = JSON.parse(x)
                const fileJson = new File([JSON.stringify(look)], id.toString() + ".json", {type: "application/json'"});
                look_data.append('look', fileJson, id.toString() + ".json")
                this.serviceJP.saveGardenLook(look_data).subscribe(res => {
                  
                  this.show_success = true
                  setTimeout(() => {
                    this.router.navigate(["firms"])
                    localStorage.removeItem('garden')
                  }, 4000);
                })
              })

          })
        } else {
          this.serviceJR.addNew(this.firm.name, this.logged.username, schedule_date_string, job_date_string, job_finished_date_string, this.garden_size, this.fountain_size, this.greenery_size, 
            this.n_tables, this.n_chairs, this.details, services_string, false, -1).subscribe(code => {
              console.log(code);

              this.serviceJR.getMaxId().subscribe(id => {
                let look_data = new FormData()
                let x = localStorage.getItem('garden')
                let look: any
                if(x) look = JSON.parse(x)
                const fileJson = new File([JSON.stringify(look)], id.toString() + ".json", {type: "application/json'"});
                look_data.append('look', fileJson, id.toString() + ".json")
                this.serviceJR.saveGardenLook(look_data).subscribe(res => {
                  
                  this.show_success = true
                  setTimeout(() => {
                    this.router.navigate(["firms"])
                    localStorage.removeItem('garden')
                  }, 4000);
                })
              })

          })
        }
        
      }
    }
  }

  getArray(services: string){
    return services.split(',')
  }

  dateChange(){
    this.job_date_bool = true
  }

  timeChange(){
    this.job_time_bool = true
  }

  mapConfig(){
    if(this.mapReference){
      let map = lmap.map(this.mapReference.nativeElement).setView([this.firm.location.lat, this.firm.location.long], 13)
  
      lmap.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map);
  
      lmap.marker([this.firm.location.lat, this.firm.location.long]).addTo(map)
    } else {
      console.log("not loaded");
      
    }
  }

}
