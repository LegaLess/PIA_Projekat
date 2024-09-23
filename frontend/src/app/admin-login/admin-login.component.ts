import { Component } from '@angular/core';
import { Job } from '../models/job';
import CryptoES from 'crypto-es';
import { UserService } from '../services/user.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-admin-login',
  templateUrl: './admin-login.component.html',
  styleUrls: ['./admin-login.component.css']
})
export class AdminLoginComponent {
  username: string = ""
  password: string = ""
  message: string = ""

  constructor(private userServis: UserService, private router: Router) { }

  ngOnInit(){
    this.username = ""
    this.password = ""
    this.message = ""
  }

  login(){
    if(this.username == "" || this.password == ""){
      this.message = "You need to enter both username and password!"
    } else {
      let pas_hash = CryptoES.SHA256(this.password).toString()
      this.userServis.login(this.username, pas_hash).subscribe(usr => {
        if(usr){
          if(usr.type == "Admin") {
            this.message = ""

            localStorage.setItem("admin", JSON.stringify(usr))
            this.router.navigate(['admin'])
          } else {
            this.message = "Unknown user type"
            this.username = ""
            this.password = ""
          }
        } else {
          this.message = "Didn't find a user in DB"
          this.username = ""
          this.password = ""
        }
      })
    }
  }
}
