import { FirmServiceDB } from "./frim-service"

export class Firm{
    name: string = ""
    address: string = ""
    employed: string[] = []
    rating: number = 0
    services: FirmServiceDB[] = []
    phone_number: string = ""
    comments: string[] = []
}