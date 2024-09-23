import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { User } from '../models/user';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {

  logged: User = new User()
  logged_bool: boolean = false
  admin_bool: boolean = false

  constructor(private router: Router) { }

  ngOnInit(){
    this.checkLogIn()

    // Listen to router changing coponents and check everytime if the user is logged in
    this.router.events.subscribe(event => {
      if(event instanceof NavigationEnd){
        this.checkLogIn()
      }
    })
  }

  checkLogIn(){
    let x = localStorage.getItem('logged')
    let y = localStorage.getItem('admin')
    if(x) {
      this.logged = JSON.parse(x)
      this.logged_bool = true;
    }
    else {
      this.logged_bool = false
    }

    if(y) {
      this.admin_bool = true;
    }
    else {
      this.admin_bool = false
    }

  }

  isActive(comp: string){
    return comp == this.router.url
  }

  logout(){
    localStorage.removeItem('logged')
    localStorage.removeItem('admin')
    this.ngOnInit()
    this.router.navigate([""])
  }

  login(){
    this.router.navigate([""])
  }
}
