import { Component } from '@angular/core';
import { User } from '../models/user';
import { UserService } from '../services/user.service';
import { Firm } from '../models/firm';
import { FirmService } from '../services/firm.service';
import { Router } from '@angular/router';
import { PendingReg } from '../models/pending_registration';
import { DeclinedUserService } from '../services/declined-user.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent {

  allUsers: User[] = []
  allFirms: Firm[] = []
  allPendingRegs: PendingReg[] = []

  constructor(private userS: UserService, private firmS: FirmService, private router: Router, 
    private dUserS: DeclinedUserService
  ) { }

  ngOnInit(){

    this.allUsers = []
    this.allFirms = []
    this.allPendingRegs = []

    this.userS.getAll().subscribe(data => {
      data.forEach(usr => {
        if(usr.type != "Admin"){
          this.allUsers.push(usr)
        }
      })
      console.log(this.allUsers);
      
    })

    this.firmS.getAllSearch('', '').subscribe(data => {
      this.allFirms = data
    })

    this.userS.getAllPendingRegs().subscribe(data => {
      this.allPendingRegs = data
      console.log(this.allPendingRegs);
      
    })
  }

  edit(usr: User){
    localStorage.setItem('logged', JSON.stringify(usr))
    
    this.router.navigate(['profile'])
  }

  deactivate(usr: User){
    this.userS.setActive(usr.username, false).subscribe(data => {
      this.ngOnInit()
    })
  }

  activate(usr: User){
    this.userS.setActive(usr.username, true).subscribe(data => {
      this.ngOnInit()
    })
  }

  accept(req: PendingReg){
    this.userS.addNewUser(req.username, req.password, req.name, req.surname, req.type, 
      req.sex, req.address, req.contact_number, req.email, req.pfp_path, req.credit_card_number
    ).subscribe(data => {
      this.userS.deletePendingReg(req._id).subscribe(code => {
        console.log(code);
        this.ngOnInit()
        
      })
    })
  }

  decline(req: PendingReg){
    this.dUserS.addNew(req.username, req.email).subscribe(data => {
      this.userS.deletePendingReg(req._id).subscribe(code => {
        console.log(code);
        this.ngOnInit()
        
      })
    })
  }

  toDecoratorForm(){
    localStorage.removeItem('logged')
    this.router.navigate(['decorator-form'])
  }

  toFirmForm(){
    localStorage.removeItem('logged')
    this.router.navigate(['firm-form'])
  }

  unblock(usr: User){
    this.userS.setBlocked(usr.username, false).subscribe(() => {
      this.ngOnInit()
    })
  }

}
