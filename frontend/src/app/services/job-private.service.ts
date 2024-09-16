import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Job } from '../models/job';

@Injectable({
  providedIn: 'root'
})
export class JobPrivateService {

  constructor(private http: HttpClient) { }

  addNew(firmT: string, requestedT: string, schedule_dateT: string, job_dateT: string, garden_sizeT: number, pool_sizeT: number, greenery_sizeT: number,
        tables_and_chairs_sizeT: number, detailsT: string, servicesT: string, finishedT: boolean, ratingT: number
  ){
    const data = {
      idJP: -1,
      firm: firmT,
      requested: requestedT,
      schedule_date: schedule_dateT,
      job_date: job_dateT,
      garden_size: garden_sizeT,
      pool_size: pool_sizeT,
      greenery_size: greenery_sizeT,
      tables_and_chairs_size: tables_and_chairs_sizeT,
      details: detailsT,
      comment: "",
      services: servicesT,
      finished: finishedT,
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
}
