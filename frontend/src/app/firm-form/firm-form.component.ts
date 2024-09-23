import { Component, ElementRef, ViewChild } from '@angular/core';
import * as lmap from 'leaflet'
import { User } from '../models/user';
import { UserService } from '../services/user.service';
import { FirmService } from '../services/firm.service';
import { LocationLatLong } from '../models/location';
import { FirmServiceDB } from '../models/frim-service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-firm-form',
  templateUrl: './firm-form.component.html',
  styleUrls: ['./firm-form.component.css']
})
export class FirmFormComponent {
  @ViewChild('mapT', { static: false }) mapReference!: ElementRef;

  name: string = ""
  address: string = ""
  services_string: string = ""
  prices_string: string = ""
  map: lmap.Map | null = null
  lat: number = 0
  lng: number = 0
  old_marker: lmap.Marker | null = null
  contact_number: string = ""
  annual_leave: string = ""
  leave_start: Date | null = null
  leave_end: Date | null = null
  available_decorators: User[] = []
  added_decs: boolean[] = []
  employees: string[] = []
  message: string = ""

  constructor(private userS: UserService, private firmS: FirmService, private router: Router) { }

  ngOnInit(){
    this.available_decorators = []
    this.added_decs = []
    this.employees = []
    this.leave_end = null
    this.leave_start = null
    this.old_marker = null
    
    this.userS.getAll().subscribe(data => {
      data.forEach(usr => {
        if(usr.type == "Decorator" && usr.works_for == ""){
          this.available_decorators.push(usr)
          this.added_decs.push(false)
        }
      })
    })
  }

  ngAfterViewInit(){
    this.mapConfig()
  }

  mapConfig(){    
    if(this.mapReference){
      
      this.map = lmap.map(this.mapReference.nativeElement).setView([44.785873, 20.475181], 13)
  
      lmap.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(this.map);

      this.map.on('click', this.mapClicked.bind(this)); // bind Stavlja ispravan kontekst koji funkcija treba da koristi
      // funkcija koju prosledjujem je callback pa moze da se desi da se this izgubi
  
    } else {
      console.log("not loaded");
      
    }
  }

  mapClicked(event: lmap.LeafletMouseEvent){
    const { lat, lng } = event.latlng;
    this.lat = lat
    this.lng = lng

    if(this.old_marker && this.map){
      this.map.removeLayer(this.old_marker)
    }

    if(this.map){
      this.old_marker = lmap.marker([lat, lng]).addTo(this.map)
    }
  }

  decAdded(usr: User, ind: number){
    this.employees.push(usr.username)
    this.added_decs[ind] = true
  }

  add(){
    if(this.name == "" || this.address == "" || this.services_string == "" || this.prices_string == "" || 
      this.lat == 0 || this.contact_number == "" || !this.leave_start || !this.leave_end
    ){
      this.message = "All fields need to be filled including map location"
    } else {
      this.message = ""

      let loc = new LocationLatLong()
      loc.lat = this.lat
      loc.long = this.lng
      this.firmS.addNew(this.name, this.address, this.generateServices(), loc, this.contact_number, this.employees, 
      this.generateAnualLeave()).subscribe(data => {
        console.log(data);
        this.employees.forEach(emp => {
          this.userS.setWorksFor(emp, this.name).subscribe(code => {
            console.log(code);
            
          })
        })
        this.router.navigate(['admin'])
      })
    }
  }

  generateServices(): FirmServiceDB[]{
    let services_names = this.services_string.split(',')
    let services_prices = this.prices_string.split(',')
    let services: FirmServiceDB[] = []

    for (let i = 0; i < services_names.length; i++) {
      let new_service = new FirmServiceDB()
      new_service.service = services_names[i]
      new_service.price = parseInt(services_prices[i])
      services.push(new_service)
    }

    return services
  }

  generateAnualLeave(): string{
    // let leave_end_str = ""
    // let leave_start_str = ""
    // if(this.leave_end){
    //   leave_end_str = this.leave_end.getFullYear() + '-' + ((this.leave_end.getMonth() + 1 < 10) ? '0' : '') + 
    //                           (this.leave_end.getMonth() + 1) + '-' + 
    //                           ((this.leave_end.getDate() < 10) ? '0' : '') + this.leave_end.getDate()
    // }
    // if(this.leave_start){
    //   leave_start_str = this.leave_start.getFullYear() + '-' + ((this.leave_start.getMonth() + 1 < 10) ? '0' : '') + 
    //                           (this.leave_start.getMonth() + 1) + '-' + 
    //                           ((this.leave_start.getDate() < 10) ? '0' : '') + this.leave_start.getDate()
    // }

    return this.leave_start?.toString() + ' ' + this.leave_end?.toString()
  }

}
