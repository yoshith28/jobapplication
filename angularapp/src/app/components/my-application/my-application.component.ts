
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

  // jobs: any[] = [];
  applicaions : Application[] = [];
  errorMessage: string = '';
  currentUserId: number | null = null;

  constructor(private router: Router , private service : JobService, private appService : ApplicationService) { }

  ngOnInit(): void {
    const userId = localStorage.getItem('userId');
    if (userId) {
      this.currentUserId = +userId;
      this.fetchApplicationsByUserId(this.currentUserId);
    } else {
      this.errorMessage = 'User not logged in or User ID not found in local storage.';
    }
  }

  fetchApplicationsByUserId(userId: number): void {
    try {

      this.appService.getApplicationsByUserId(userId).subscribe((result)=>{
        this.applicaions = result;
      });

      // Replace with JobService API call later
      // Example mock data:
      // this.jobs = [
      //   {
      //     title: 'Backend Developer',
      //     company: 'Infosys',
      //     location: 'Pune',
      //     status: 'Interviewing'
      //   },
      //   {
      //     title: 'Frontend Engineer',
      //     company: 'Wipro',
      //     location: 'Hyderabad',
      //     status: 'Applied'
      //   }
      // ];

    } catch (error) {
      this.errorMessage = 'Failed to load application history.';
    }
  }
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
