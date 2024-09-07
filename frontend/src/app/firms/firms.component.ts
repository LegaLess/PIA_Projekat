import { Component } from '@angular/core';
import { Firm } from '../models/firm';
import { FirmService } from '../services/firm.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-firms',
  templateUrl: './firms.component.html',
  styleUrls: ['./firms.component.css']
})
export class FirmsComponent {

  firms: Firm[] = []
  search_name: string = ""
  search_address: string = ""
  sortNameDir: number = 1
  sortAddressDir: number = 1

  constructor(private serviceF: FirmService, private router: Router) { }

  ngOnInit(){
    this.firms = []
    this.serviceF.getAllSearch('', '').subscribe(data => {
      if(data) {
        this.firms = data
        console.log(this.firms);
        
      }
    })
  }

  halfStar(rating: number){
    return Math.round(rating) > rating
  }

  switchToDetailed(firm: Firm){
    localStorage.setItem("selected_firm", JSON.stringify(firm))
    this.router.navigate(["detailed-firm"])
  }

  search(){
    this.serviceF.getAllSearch(this.search_name, this.search_address).subscribe(data => {
      if(data) this.firms = data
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

}
