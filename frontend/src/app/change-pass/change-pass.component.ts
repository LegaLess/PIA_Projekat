import { Component } from '@angular/core';
import { User } from '../models/user';
import { Router } from '@angular/router';
import { UserService } from '../services/user.service';
import CryptoES from 'crypto-es';

@Component({
  selector: 'app-change-pass',
  templateUrl: './change-pass.component.html',
  styleUrls: ['./change-pass.component.css']
})
export class ChangePassComponent {

  old_pass: string = ""
  new_pass: string = ""
  conf_pass: string = ""
  message: string = ""
  username: string = ""
  found: User = new User()

  constructor(private router: Router, private serviceU: UserService) { }

  change_pass(){
    this.serviceU.getUserByUsername(this.username).subscribe(usr => {
      this.found = usr
      console.log(usr);
      
      this.old_pass = CryptoES.SHA256(this.old_pass).toString()
      const pass_regex = /^(?!\d)(?!\W)(?=.*\W)(?=.*[A-Z])(?=(.*[a-z]){3,})(?=.*[0-9]).{6,10}$/g

      if(pass_regex.exec(this.new_pass) == null){
        this.message = "Wrong password format"
      } else {
        if(this.old_pass != this.found.password){
          this.message = "Wrong old password"
        } else {
          if(this.conf_pass != this.new_pass){
            this.message = "Confirmed password is not the same"
          } else {
            this.new_pass = CryptoES.SHA256(this.new_pass).toString()
            this.serviceU.changePassword(this.username, this.new_pass).subscribe(data => {
              this.message = ""
              this.router.navigate([""])
            })
          }
        }
      }
    })
  }

}
