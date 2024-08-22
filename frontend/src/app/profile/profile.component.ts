import { Component } from '@angular/core';
import { User } from '../models/user';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {

  logged: User = new User()
  path: string = "http://localhost:4000/profile-images/"

  constructor() { }

  ngOnInit(){
    let x = localStorage.getItem('logged')
    if(x) this.logged = JSON.parse(x)
    console.log(this.logged)
    this.path = this.path + this.logged.pfp_path
  }

}
