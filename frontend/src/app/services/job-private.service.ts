import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class JobPrivateService {

  constructor(private http: HttpClient) { }

  addNew(schedule_dateT: string, job_dateT: string, garden_sizeT: number, pool_sizeT: number, greenery_sizeT: number,
        tables_and_chairsT: number, detailsT: string, servicesT: string, finishedT: boolean, ratingT: number
  ){
    const data = {
      schedule_date: schedule_dateT,
      job_date: job_dateT,
      garden_size: garden_sizeT,
      pool_size: pool_sizeT,
      greenery_size: greenery_sizeT,
      tables_and_chairs: tables_and_chairsT,
      details: detailsT,
      services: servicesT,
      finished: finishedT,
      rating: ratingT,
    }

    return this.http.post<string>("http://localhost:4000/job-private/addNew", data)
  }
}
