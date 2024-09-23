import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Firm } from '../models/firm';
import { FirmServiceDB } from '../models/frim-service';
import { LocationLatLong } from '../models/location';

@Injectable({
  providedIn: 'root'
})
export class FirmService {

  constructor(private http: HttpClient) { }

  getAllSearch(searchN: string, searchA: string){
    return this.http.get<Firm[]>("http://localhost:4000/firm/getAllSearch", {params: {searchName: searchN, searchAddress: searchA}})
  }

  addNew(nameT: string, addressT: string, servicesT: FirmServiceDB[], locationT: LocationLatLong, phone_numberT: string, 
    employedT: string[], anual_leaveT: string
  ){
    const data = {
      name: nameT,
      address: addressT,
      services: servicesT,
      location: locationT,
      phone_number: phone_numberT,
      employed: employedT,
      anual_leave: anual_leaveT,
      rating: 0,
      comments: []
    }
    return this.http.post<string>("http://localhost:4000/firm/addNew", data)
  }

  addComment(nameT: string, commentT: string){
    const data = {
      name: nameT,
      comment: commentT
    }

    return this.http.post<string>("http://localhost:4000/firm/addComment", data)
  }

  setRating(nameT: string, ratingT: number){
    const data = {
      name: nameT,
      rating: ratingT
    }

    return this.http.post<string>("http://localhost:4000/firm/setRating", data)
  }
}
