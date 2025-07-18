
import { Component, Inject, Injectable, OnInit, Optional } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-my-application',
  templateUrl: './my-application.component.html',
  styleUrls: ['./my-application.component.css']
})
export class MyApplicationComponent implements OnInit {

  jobs: any[] = [];
  errorMessage: string = '';
  currentUserId: number | null = null;

  constructor(@Optional() @Inject(Router) private router: Router | null) { }

  ngOnInit(): void {
    const userId = localStorage.getItem('userId');
    if (userId) {
      this.currentUserId = +userId;
      this.fetchJobsByUserId(this.currentUserId);
    } else {
      this.errorMessage = 'User not logged in or User ID not found in local storage.';
    }
  }

  fetchJobsByUserId(userId: number): void {
    try {
      // Replace with JobService API call later
      // Example mock data:
      this.jobs = [
        {
          title: 'Backend Developer',
          company: 'Infosys',
          location: 'Pune',
          status: 'Interviewing'
        },
        {
          title: 'Frontend Engineer',
          company: 'Wipro',
          location: 'Hyderabad',
          status: 'Applied'
        }
      ];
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
