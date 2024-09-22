import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { HttpClientModule } from '@angular/common/http'
import { FormsModule } from '@angular/forms';
import { OwnerComponent } from './owner/owner.component';
import { DecoratorComponent } from './decorator/decorator.component';
import { RegisterComponent } from './register/register.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { LayoutRLComponent } from './layout-rl/layout-rl.component';
import { HeadComponent } from './head/head.component';
import { RecaptchaFormsModule, RecaptchaModule } from 'ng-recaptcha';
import { ProfileComponent } from './profile/profile.component';
import { ChangePassComponent } from './change-pass/change-pass.component';
import { FirmsComponent } from './firms/firms.component';
import { StarRatingModule } from 'angular-star-rating';
import { DetailedFirmComponent } from './detailed-firm/detailed-firm.component'
import { GoogleMap, GoogleMapsModule } from '@angular/google-maps';
import { CanvasComponent } from './canvas/canvas.component';
import { AppointmentsComponent } from './appointments/appointments.component';
import { MaintenancePageComponent } from './maintenance-page/maintenance-page.component';
import { AppointmentsDecoratorComponent } from './appointments-decorator/appointments-decorator.component';
import { MaintenanceDecoratorComponent } from './maintenance-decorator/maintenance-decorator.component';
import { StatisticsComponent } from './statistics/statistics.component';
import { NgChartsModule } from 'ng2-charts';


@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    OwnerComponent,
    DecoratorComponent,
    RegisterComponent,
    HeaderComponent,
    FooterComponent,
    LayoutRLComponent,
    HeadComponent,
    ProfileComponent,
    ChangePassComponent,
    FirmsComponent,
    DetailedFirmComponent,
    CanvasComponent,
    AppointmentsComponent,
    MaintenancePageComponent,
    AppointmentsDecoratorComponent,
    MaintenanceDecoratorComponent,
    StatisticsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    RecaptchaModule,
    RecaptchaFormsModule,
    StarRatingModule.forRoot(),
    GoogleMapsModule,
    NgChartsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
