import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Firm } from '../models/firm';

@Injectable({
  providedIn: 'root'
})
export class FirmService {

  constructor(private http: HttpClient) { }

  getAllSearch(searchT: string, byT: string){
    return this.http.get<Firm[]>("http://localhost:4000/firm/getAllSearch", {params: {search: searchT, by: byT}})
  }
}
