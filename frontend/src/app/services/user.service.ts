import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) { }

  login(usernameT: string, passwordT: string){
    const data = {
      username: usernameT,
      password: passwordT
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
      blocked: false
    }
    return this.http.post<string>("http://localhost:4000/user/register", data)
  }

  pfpUpload(imageFD: FormData){
    return this.http.post<string>("http://localhost:4000/user/pfpUpload", imageFD)
  }

  gardenImageUpload(gImage: FormData){
    return this.http.post<string>("http://localhost:4000/user/gardenImageUpload", gImage)
  }

  changeName(usernameT: string, nameT: string){
    const data = {
      username: usernameT,
      name: nameT
    }
    return this.http.post<string>("http://localhost:4000/user/changeName", data)
  }

  changeSurname(usernameT: string, surnameT: string){
    const data = {
      username: usernameT,
      surname: surnameT
    }
    return this.http.post<string>("http://localhost:4000/user/changeSurname", data)
  }

  changeAddress(usernameT: string, addressT: string){
    const data = {
      username: usernameT,
      address: addressT
    }
    return this.http.post<string>("http://localhost:4000/user/changeAddress", data)
  }

  changeEmail(usernameT: string, emailT: string){
    const data = {
      username: usernameT,
      email: emailT
    }
    return this.http.post<string>("http://localhost:4000/user/changeEmail", data)
  }

  changeContact(usernameT: string, contact_numberT: string){
    const data = {
      username: usernameT,
      contact_number: contact_numberT
    }
    return this.http.post<string>("http://localhost:4000/user/changeContactNumber", data)
  }

  changeCCN(usernameT: string, ccn: string){
    const data = {
      username: usernameT,
      credit_card_number: ccn
    }
    return this.http.post<string>("http://localhost:4000/user/changeCCN", data)
  }

  changePfpPath(usernameT: string, pp: string){
    const data = {
      username: usernameT,
      pfp_path: pp
    }
    return this.http.post<string>("http://localhost:4000/user/changePfp_path", data)
  }

  changePassword(usernameT: string, np: string){
    const data = {
      username: usernameT,
      new_pass: np
    }
    return this.http.post<string>("http://localhost:4000/user/changePassword", data)
  }

  setBlocked(usernameT: string, blockedT: boolean){
    const data = {
      username: usernameT,
      blocked: blockedT
    }
    return this.http.post<string>("http://localhost:4000/user/setBlocked", data)
  }
}
