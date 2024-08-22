import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) { }

  login(username: string, password: string){
    const data = {
      username: username,
      password: password
    }

    return this.http.post<User>("http://localhost:4000/user/login", data)
  }

  register(fd: FormData){
    const data = {
      username: fd.get('username'),
      password: fd.get('password'),
      name: fd.get('name'),
      surname: fd.get('surname'),
      type: fd.get('type'),
      sex: fd.get('sex'),
      address: fd.get('address'),
      contact_number: fd.get('contact_number'),
      email: fd.get('email'),
      pfp_path: fd.get('pfp_path'),
      credit_card_number: fd.get('credit_card_number'),
    }
    return this.http.post<string>("http://localhost:4000/user/register", data)
  }

  pfpUpload(imageFD: FormData){
    return this.http.post<string>("http://localhost:4000/user/pfpUpload", imageFD)
  }
}
