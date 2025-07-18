import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AddJobComponent } from './components/add-job/add-job.component';
import { ViewApplicationComponent } from './components/view-application/view-application.component';
import { LoginComponent } from './components/login/login.component';
import { HomeComponent } from './components/home/home.component';
import { AuthGuard } from './auth.guard';
import { JobListComponent } from './components/job-list/job-list.component';
import { MyApplicationComponent } from './components/my-application/my-application.component';
import { ApplicationDetailsComponent } from './components/application-details/application-details.component';

const routes: Routes = [
  {path:'', component:HomeComponent,pathMatch:'full'},
  {path:'job-list', component:JobListComponent},
  {path:'add-job',component:AddJobComponent},
  {path:'view-all-application', component:ViewApplicationComponent},
  {path:'login', component:LoginComponent, canActivate:[AuthGuard]},
  {path:'my-application', component:MyApplicationComponent},
  {path:'application-details',component:ApplicationDetailsComponent}
  // {path:'**', redirectTo:'/login'}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
