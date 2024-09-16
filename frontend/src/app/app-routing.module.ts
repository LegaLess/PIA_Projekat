import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { OwnerComponent } from './owner/owner.component';
import { DecoratorComponent } from './decorator/decorator.component';
import { RegisterComponent } from './register/register.component';
import { LayoutRLComponent } from './layout-rl/layout-rl.component';
import { ProfileComponent } from './profile/profile.component';
import { ChangePassComponent } from './change-pass/change-pass.component';
import { FirmsComponent } from './firms/firms.component';
import { DetailedFirmComponent } from './detailed-firm/detailed-firm.component';
import { AppointmentsComponent } from './appointments/appointments.component';

const routes: Routes = [{
  path: '',
  component: LayoutRLComponent,
  children:[
    {path:"", component: LoginComponent},
    {path:"owner", component: OwnerComponent},
    {path:"decorator", component: DecoratorComponent},
    {path:"register", component: RegisterComponent},
    {path:"profile", component: ProfileComponent},
    {path:"change_pass", component: ChangePassComponent},
    {path:"firms", component: FirmsComponent},
    {path:"detailed-firm", component: DetailedFirmComponent},
    {path:"appointments", component: AppointmentsComponent}
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
