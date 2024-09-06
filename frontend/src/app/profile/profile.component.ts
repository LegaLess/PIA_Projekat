import { Component } from '@angular/core';
import { User } from '../models/user';
import { UserService } from '../services/user.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {

  logged: User = new User()
  path: string = ""
  message_pfp: string = ""

  new_name: string = ""
  new_surname: string = ""
  new_address: string = ""
  new_email: string = ""
  new_contact: string = ""
  new_credit_card: string = ""
  new_pfp: File = new File([], "")
  new_pfp_path: string = ""

  constructor(private userS: UserService) { }

  ngOnInit(){
    this.new_name = ""
    this.new_surname = ""
    this.new_address = ""
    this.new_email = ""
    this.new_contact = ""
    this.new_credit_card = ""
    this.path = "http://localhost:4000/profile-images/"
    let x = localStorage.getItem('logged')
    if(x) this.logged = JSON.parse(x)
    this.path = this.path + this.logged.pfp_path
    console.log(this.path);
    
  }

  fileSelected(event: any){
    if (event.target.files && event.target.files.length > 0) {
      this.new_pfp = event.target.files[0];

      const img = new Image();
      img.src = window.URL.createObjectURL( this.new_pfp );
      
      img.onload = () => {

        const width = img.naturalWidth;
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

  change(field: string){
    switch(field){
      case 'name':
        this.userS.changeName(this.logged.username, this.new_name).subscribe(res => {
          console.log(res)
          this.logged.name = this.new_name
          localStorage.setItem('logged', JSON.stringify(this.logged))
          this.ngOnInit()
        })
        break
      case 'surname':
        this.userS.changeSurname(this.logged.username, this.new_surname).subscribe(res => {
          console.log(res)
          this.logged.surname = this.new_surname
          localStorage.setItem('logged', JSON.stringify(this.logged))
          this.ngOnInit()

        })
        break
      case 'address':
        this.userS.changeAddress(this.logged.username, this.new_address).subscribe(res => {
          console.log(res)
          this.logged.address = this.new_address
          localStorage.setItem('logged', JSON.stringify(this.logged))
          this.ngOnInit()

        })
        break
      case 'email':
        this.userS.changeEmail(this.logged.username, this.new_email).subscribe(res => {
          console.log(res)
          this.logged.email = this.new_email
          localStorage.setItem('logged', JSON.stringify(this.logged))
          this.ngOnInit()

        })
        break
      case 'contact':
        this.userS.changeContact(this.logged.username, this.new_contact).subscribe(res => {
          console.log(res)
          this.logged.contact_number = this.new_contact
          localStorage.setItem('logged', JSON.stringify(this.logged))
          this.ngOnInit()

        })
        break
      case 'ccn':
        this.userS.changeCCN(this.logged.username, this.new_credit_card).subscribe(res => {
          console.log(res)
          this.logged.credit_card_number = this.new_credit_card
          localStorage.setItem('logged', JSON.stringify(this.logged))
          this.ngOnInit()

        })
        break
      case 'pfp':
        let imageFormData = new FormData();
        imageFormData.append('image', this.new_pfp, this.logged.username + this.new_pfp.name.slice(this.new_pfp.name.length-4))
        this.userS.pfpUpload(imageFormData).subscribe(res => {
          this.new_pfp_path = this.logged.username + this.new_pfp.name.slice(this.new_pfp.name.length-4)
          
  
          this.userS.changePfpPath(this.logged.username, this.new_pfp_path).subscribe(nes => {
            this.logged.pfp_path = this.new_pfp_path + '?timestamp=' + new Date().getTime(); // Add the timestamp to prevent browser from
            // using the cached image
            
            localStorage.setItem('logged', JSON.stringify(this.logged))
            this.ngOnInit()
          })
        })

    }
  }

}
