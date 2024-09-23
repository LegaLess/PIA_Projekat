import { FirmServiceDB } from "./frim-service"
import { LocationLatLong } from "./location"

export class Firm{
    name: string = ""
    address: string = ""
    location: LocationLatLong = new LocationLatLong()
    employed: string[] = []
    rating: number = 0
    services: FirmServiceDB[] = []
    phone_number: string = ""
    comments: string[] = []
    anual_leave: string = ""
}