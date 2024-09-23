import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DeclinedUser } from '../models/declined_user';

@Injectable({
  providedIn: 'root'
})
export class DeclinedUserService {

  constructor(private http: HttpClient) { }

  addNew(usernameT: string, emailT: string){
    
    const data = {
      username: usernameT,
      email: emailT
    }
    
    return this.http.post<string>("http://localhost:4000/declined-user/addNew", data)
  }

  getAll(){

    return this.http.get<DeclinedUser[]>("http://localhost:4000/declined-user/getAll")
  }
}
