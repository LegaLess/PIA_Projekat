import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Decline } from '../models/decline';

@Injectable({
  providedIn: 'root'
})
export class DeclineService {

  constructor(private http: HttpClient) { }

  addNew(declined_byT: string, job_idT: string, maintenance_idT: string, commentT: string){
    
    const data = {
      declined_by: declined_byT,
      job_id: job_idT,
      maintenance_id: maintenance_idT,
      comment: commentT
    }
    
    return this.http.post<string>("http://localhost:4000/decline/addNew", data)
  }

  getAll(){
    
    return this.http.get<Decline[]>("http://localhost:4000/decline/getAll")
  }
}
