import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './components/home/home.component';
import { ErrorComponent } from './components/error/error.component';
import { AddJobComponent } from './components/add-job/add-job.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ViewApplicationComponent } from './components/view-application/view-application.component';
import { JobListComponent } from './components/job-list/job-list.component';
import { ApplicationDetailsComponent } from './components/application-details/application-details.component';
import { MyApplicationComponent } from './components/my-application/my-application.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { JobApplicationComponent } from './components/job-application/job-application.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HttpClientModule } from '@angular/common/http';


@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    ErrorComponent,
    AddJobComponent,
    ViewApplicationComponent,
    JobListComponent,
    ApplicationDetailsComponent,
    MyApplicationComponent,
    LoginComponent,
    RegisterComponent,
    JobApplicationComponent,
    NavbarComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
