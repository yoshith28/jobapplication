
import { Component, Inject, Injectable, OnInit, Optional } from '@angular/core';
import { Router } from '@angular/router';
import { JobService } from 'src/app/services/job.service';
import { ApplicationService } from 'src/app/services/application.service';
import { Application } from 'src/app/models/application.model';

@Component({
  selector: 'app-my-application',
  templateUrl: './my-application.component.html',
  styleUrls: ['./my-application.component.css']
})
export class MyApplicationComponent implements OnInit {

  jobs: any[] = [];
  // applicaions : any[] = [];
  errorMessage: string = '';
  currentUserId: number | null = null;

  results : any[] = [];

  constructor(private router: Router , private jobService : JobService, private appService : ApplicationService) { }

  ngOnInit(): void {
    this.currentUserId= +localStorage.getItem('userId');
    // this.fetchApplicationsByUserId(this.currentUserId);
    this.fetchJobsByUserId(this.currentUserId);
    
  }

  fetchJobsByUserId(currentUserId) {
    this.jobService.getAllJobs().subscribe((result)=>{
      let sourceData = result;
      // this.jobs = result;
      for(let job of sourceData) {
        let applications = job.applications;
        console.log(applications);
        
        for(let app of applications) {
         
          if(app.user.userId === currentUserId) {
            this.results.push({...app, jobTitle : job.title});
          }
        }
      }
    });
  }

  // fetchApplicationsByUserId(userId: number): void {
  //   try {

  //     this.appService.getApplicationsByUserId(userId).subscribe((result)=>{
  //       this.applicaions = result;
  //     });

  //   } catch (error) {
  //     this.errorMessage = 'Failed to load application history.';
  //   }
  // }
}


// import { Component, OnInit } from '@angular/core';
// import { Job } from 'src/app/models/job.model';

// @Component({
//   selector: 'app-my-application',
//   templateUrl: './my-application.component.html',
//   styleUrls: ['./my-application.component.css']
// })
// export class MyApplicationComponent implements OnInit {

//   jobs : Job[] = [];
//   errorMessage : string = '';
//   currentUserId : number | null = null;
//   constructor() { }

//   ngOnInit(): void {
//     const userId = localStorage.getItem('userId');
//     if(userId) {
//       this.currentUserId = +userId;
//       this.fetchJobsByUserId(this.currentUserId);
//     }
//     else {
//       this.errorMessage = 'User ID not found in local storage';
//     }
//   }

//   fetchJobsByUserId(userId : number) : void {

//   }

// }
