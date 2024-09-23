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
import { MaintenancePageComponent } from './maintenance-page/maintenance-page.component';
import { AppointmentsDecoratorComponent } from './appointments-decorator/appointments-decorator.component';
import { MaintenanceDecoratorComponent } from './maintenance-decorator/maintenance-decorator.component';
import { StatisticsComponent } from './statistics/statistics.component';
import { AdminComponent } from './admin/admin.component';
import { AdminLoginComponent } from './admin-login/admin-login.component';
import { DecoratorFormComponent } from './decorator-form/decorator-form.component';
import { FirmFormComponent } from './firm-form/firm-form.component';
import { StartingPageComponent } from './starting-page/starting-page.component';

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
    {path:"appointments", component: AppointmentsComponent},
    {path:"maintenance", component: MaintenancePageComponent},
    {path:"appointments-decorator", component: AppointmentsDecoratorComponent},
    {path:"maintenance-decorator", component: MaintenanceDecoratorComponent},
    {path:"statistics", component: StatisticsComponent},
    {path:"admin", component: AdminComponent},
    {path:"admin-login", component: AdminLoginComponent},
    {path:"decorator-form", component: DecoratorFormComponent},
    {path:"firm-form", component: FirmFormComponent},
    {path:"starting-page", component: StartingPageComponent}
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
