import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Job } from '../models/job';

@Injectable({
  providedIn: 'root'
})
export class JobPrivateService {

  constructor(private http: HttpClient) { }

  addNew(firmT: string, requestedT: string, schedule_dateT: string, job_dateT: string, job_finished_dateT: string, garden_sizeT: number, pool_sizeT: number, greenery_sizeT: number,
        tables_and_chairs_sizeT: number, detailsT: string, servicesT: string, finishedT: boolean, ratingT: number
  ){
    const data = {
      idJP: -1,
      firm: firmT,
      accepted_by: "",
      requested: requestedT,
      schedule_date: schedule_dateT,
      job_date: job_dateT,
      job_finished_date: job_finished_dateT,
      garden_size: garden_sizeT,
      pool_size: pool_sizeT,
      greenery_size: greenery_sizeT,
      tables_and_chairs_size: tables_and_chairs_sizeT,
      details: detailsT,
      comment: "",
      services: servicesT,
      finished: finishedT,
      maintenance: false,
      rating: ratingT,
    }

    return this.http.post<string>("http://localhost:4000/job-private/addNew", data)
  }

  saveGardenLook(look: FormData){
    return this.http.post<string>("http://localhost:4000/job-private/saveGardenLook", look)
  }

  getMaxId(){
    return this.http.get<number>("http://localhost:4000/job-private/getMaxId")
  }

  getAll(){
    return this.http.get<Job[]>("http://localhost:4000/job-private/getAll")
  }

  newCommentRating(_idT: string, commentT: string, ratingT: number){
    const data = {
      _id: _idT,
      comment: commentT,
      rating: ratingT
    }

    return this.http.post<string>("http://localhost:4000/job-private/newCommentRating", data)
  }

  delete(_idT: string){
    const data = {
      _id: _idT
    }

    return this.http.post<string>("http://localhost:4000/job-private/delete", data)
  }

  setMaintenance(_idT: string, maintenanceT: boolean){
    const data = {
      _id: _idT,
      maintenance: maintenanceT
    }

    return this.http.post<string>("http://localhost:4000/job-private/setMaintenance", data)
  }

  accept(usernameT: string, _idT: string){
    const data = {
      _id: _idT,
      username: usernameT
    }

    return this.http.post<string>("http://localhost:4000/job-private/accept", data)
  }

  setFinished(_idT: string, finishedT: boolean){
    const data = {
      _id: _idT,
      finished: finishedT
    }

    return this.http.post<string>("http://localhost:4000/job-private/setFinished", data)
  }

  setFinishedDate(_idT: string, finished_dateT: string){
    const data = {
      _id: _idT,
      finished_date: finished_dateT
    }

    return this.http.post<string>("http://localhost:4000/job-private/setFinishedDate", data)
  }
}
