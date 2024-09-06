import { Component } from '@angular/core';
import { UserService } from '../services/user.service';
import { Router } from '@angular/router';
import CryptoES from 'crypto-es';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  
  username: string = ""
  password: string = ""
  message: string = ""

  constructor(private userServis: UserService, private router: Router) { }

  login(){
    if(this.username == "" || this.password == ""){
      this.message = "You need to enter both username and password!"
    } else {
      this.password = CryptoES.SHA256(this.password).toString()
      this.userServis.login(this.username, this.password).subscribe(usr => {
        if(usr){
          localStorage.setItem("logged", JSON.stringify(usr))
          if(usr.type == "Owner") {
            this.message = ""
            // this.router.navigate(['owner'])
            this.router.navigate(['profile'])
          }
          else if(usr.type == "Decorator") {
            this.message = ""
            // this.router.navigate(['decorator'])
            this.router.navigate(['profile'])
          } else this.message = "Unknown user type"
        } else {
          this.message = "Didn't find a user in DB"
        }
      })
    }
  }

}
