import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Maintenance } from '../models/maintenance';

@Injectable({
  providedIn: 'root'
})
export class MaintenanceService {

  constructor(private http: HttpClient) { }

  addNew(firmT: string, request_dateT: string, requested_byT: string, job_idT: string, job_typeT: string){
    const data = {
      firm: firmT,
      request_date: request_dateT,
      requested_by: requested_byT,
      job_id: job_idT,
      job_type: job_typeT,
      planned_finish: "",
      accepted_by: ""
    }

    return this.http.post<string>("http://localhost:4000/maintenance/addNew", data)
  }

  accept(_idT: string, planned_finishT: string, accepted_byT: string){
    const data = {
      _id: _idT,
      planned_finish: planned_finishT,
      accepted_by: accepted_byT
    }

    return this.http.post<string>("http://localhost:4000/maintenance/accept", data)
  }

  getAll(){
    return this.http.get<Maintenance[]>("http://localhost:4000/maintenance/getAll")
  }

  getByJobId(job_idT: string){
    const data = {
      job_id: job_idT
    }

    return this.http.post<Maintenance>("http://localhost:4000/maintenance/getByJobId", data)
  }
}
