import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Job } from '../models/job';

@Injectable({
  providedIn: 'root'
})
export class JobRestaurantService {

  constructor(private http: HttpClient) { }

  addNew(firmT: string, requestedT: string, schedule_dateT: string, job_dateT: string, garden_sizeT: number, fountain_sizeT: number, greenery_sizeT: number,
        tablesT: number, chairsT: number, detailsT: string, servicesT: string, finishedT: boolean, ratingT: number
  ){
    const data = {
      idJR: -1,
      firm: firmT,
      requested: requestedT,
      schedule_date: schedule_dateT,
      job_date: job_dateT,
      garden_size: garden_sizeT,
      fountain_size: fountain_sizeT,
      greenery_size: greenery_sizeT,
      tables: tablesT,
      chairs: chairsT,
      details: detailsT,
      comment: "",
      services: servicesT,
      finished: finishedT,
      rating: ratingT,
    }

    return this.http.post<string>("http://localhost:4000/job-restaurant/addNew", data)
  }

  saveGardenLook(look: FormData){
    return this.http.post<string>("http://localhost:4000/job-restaurant/saveGardenLook", look)
  }

  getMaxId(){
    return this.http.get<number>("http://localhost:4000/job-restaurant/getMaxId")
  }

  getAll(){
    return this.http.get<Job[]>("http://localhost:4000/job-restaurant/getAll")
  }

  newCommentRating(_idT: string, commentT: string, ratingT: number){
    const data = {
      _id: _idT,
      comment: commentT,
      rating: ratingT
    }    

    return this.http.post<string>("http://localhost:4000/job-restaurant/newCommentRating", data)
  }

  delete(_idT: string){
    const data = {
      _id: _idT
    }

    return this.http.post<string>("http://localhost:4000/job-restaurant/delete", data)
  }
}
