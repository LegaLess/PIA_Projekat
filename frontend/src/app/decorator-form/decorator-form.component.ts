import { Component } from '@angular/core';
import { UserService } from '../services/user.service';
import CryptoES from 'crypto-es'
import { DeclinedUserService } from '../services/declined-user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-decorator-form',
  templateUrl: './decorator-form.component.html',
  styleUrls: ['./decorator-form.component.css']
})
export class DecoratorFormComponent {
  username: string = ""
  password: string = "" // TODO ekriptovati password
  name: string = ""
  surname: string = ""
  type: string = "Decorator"
  sex: string = ""
  address: string = ""
  contact_number: string = ""
  email: string = ""
  pfp: File | null = null // TODO dodati default profilnu
  credit_card_number: string = ""
  message: string = ""
  message_password: string = ""
  message_card: string = ""
  message_pfp: string = ""
  message_username: string = ""
  message_email: string = ""
  resolved: boolean = false
  blocked_usernames: string[] = []
  blocked_emails: string[] = []

  constructor(private userS: UserService, private dUserS: DeclinedUserService, private router: Router) { }

  ngOnInit(){
    this.blocked_emails = []
    this.blocked_usernames = []

    this.dUserS.getAll().subscribe(data => {
      data.forEach(dec => {
        this.blocked_emails.push(dec.email)
        this.blocked_usernames.push(dec.username)
      })
    })
  }

  fileSelected(event: any){
      if (event.target.files && event.target.files.length > 0) {
      this.pfp = event.target.files[0];

      const img = new Image();
      if(this.pfp) img.src = window.URL.createObjectURL( this.pfp );
    
      img.onload = () => {

        const width = img.naturalWidth
        const height = img.naturalHeight;

        window.URL.revokeObjectURL( img.src );

        if( width < 100 || height < 100 || width > 300 || height > 300) {
          this.message_pfp = "Dimensions of the image need to be between 100x100px and 300x300px"
        } else {
          this.message_pfp = ""
        }
      };
      img.onerror = () => {
        console.log('error')
      }

    }
  }
  getCreditCardImage(){
    const diners = /^(300|301|302|303)[0-9]{12}|(36|38)[0-9]{13}$/g
    const master = /^(51|52|53|54|55)[0-9]{14}$/g
    const visa = /^(4539|4556|4916|4532|4929|4485|4716)[0-9]{12}$/g
    if(diners.exec(this.credit_card_number)){
      return "assets/CreditCards/diners.png"
    } else if(master.exec(this.credit_card_number)) {
      return "assets/CreditCards/mastercard.png"
    } else if(visa.exec(this.credit_card_number)) {
      return "assets/CreditCards/visa.jpg"
    } else {
      return ""
    }
  }

  captcha(){
    this.resolved = true
  }

  register(){
    const pass_regex = /^(?!\d)(?!\W)(?=.*\W)(?=.*[A-Z])(?=(.*[a-z]){3,})(?=.*[0-9]).{6,10}$/g
    if(pass_regex.exec(this.password) == null){
      this.message_password = "Wrong password format"
    } else {
      this.message_password = ""
    }
    if(this.getCreditCardImage() == ""){
      this.message_card = "Wrong credit card number format"
    } else {
      this.message_card = ""
    }
    if(this.blocked_emails.includes(this.email)){
      this.message_email = "That email is blocked"
    } else {
      this.message_email = ""
    }
    if(this.blocked_usernames.includes(this.username)){
      this.message_username = "That username is blocked"
    } else {
      this.message_username = ""
    }
    if(this.username == "" || this.password == "" || this.name == "" || this.surname == "" || this.type == "" || this.sex == "" ||
      this.address == "" || this.contact_number == "" || this.email == "" || this.credit_card_number == ""
    ){
      this.message = "You need to fill in all fields (only profile picture is optional)"
    } else {
      this.message = ""
    }
    if(this.message != "" || this.message_password != "" || this.message_card != "" || this.message_pfp != "" || 
      this.message_username != "" || this.message_email != ""
    ) return

    const fd = new FormData()
    fd.append('username', this.username)
    fd.append('password', CryptoES.SHA256(this.password).toString())
    fd.append('name', this.name)
    fd.append('surname', this.surname)
    fd.append('type', this.type)
    fd.append('sex', this.sex)
    fd.append('address', this.address)
    fd.append('contact_number', this.contact_number)
    fd.append('email', this.email)
    fd.append('credit_card_number', this.credit_card_number)

    let pfp_path_temp = ""

    if(this.pfp) {
      pfp_path_temp = this.username + this.pfp.name.slice(this.pfp.name.length-4)
      fd.append('pfp_path', this.username + this.pfp.name.slice(this.pfp.name.length-4))
      
      let imageFormData = new FormData()
      imageFormData.append('image', this.pfp, this.username + this.pfp.name.slice(this.pfp.name.length-4))
      
      this.userS.pfpUpload(imageFormData).subscribe(res => {
        console.log(res)
      })
    }
    else {
      fd.append('pfp_path', "default.jpg")
      pfp_path_temp = 'default.jpg'
    }
    this.userS.addNewUser(this.username, CryptoES.SHA256(this.password).toString(), this.name, this.surname, 
    this.type, this.sex, this.address, this.contact_number, this.email, pfp_path_temp, this.credit_card_number).subscribe(res => {
      console.log(res)
      this.router.navigate(['admin'])
    })

  }
}
