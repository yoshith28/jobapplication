
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApplicationService } from 'src/app/services/application.service';
import { JobService } from 'src/app/services/job.service';

@Component({
  selector: 'app-view-application',
  templateUrl: './view-application.component.html',
  styleUrls: ['./view-application.component.css']
})
export class ViewApplicationComponent implements OnInit {

  jobs : any[] = [];
  applications : any[] = [];

  errorMessage: string = '';

  results : any[] = [];

  constructor(private router: Router, private jobService : JobService, private appService : ApplicationService) { }

  ngOnInit(): void {
    this.fetchJobs();
    
  }

  

  viewJobDetails(jobId: number): void {
    console.log("view application jobId" + jobId);
    
    this.router.navigate(['/application-details', jobId]);
  }

  fetchJobs() {
    this.jobService.getAllJobs().subscribe((result)=>{
      this.jobs = result;
      
    });
  }

}



// import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
// import { Job } from 'src/app/models/job.model';

// @Component({
//   selector: 'app-view-application',
//   templateUrl: './view-application.component.html',
//   styleUrls: ['./view-application.component.css']
// })
// export class ViewApplicationComponent implements OnInit {

//   jobs : Job[] = [{
//     jobId : 0,
//     title : '',
//     description : '',
//     company : '',
//     location : ''
//   }];
//   errorMessage : string = '';

//   constructor(private router : Router) { }

//   ngOnInit(): void {
//     this.fetchJobs();
//   }
//   fetchJobs() : void {
//     try {
//       this.jobs = [
//         {
//           jobId: 1,
//           title : 'Java developer',
//           description : 'Develop enterprise applications',
//           company : 'LtiMindtree',
//           location : 'Bhubaneshwar'
//         },
//         {
//           jobId: 2,
//           title : 'Python Dev',
//           description : 'Bui;d data pipelines',
//           company : 'LtiMindtree',
//           location : 'Bhubaneshwar'
//         }
//       ];

//     } 
//     catch(error) {
//         this.errorMessage = 'Failed to load jobs. Please try again later.';
//       }
//   } 
  
//   viewJobDetails(jobId : number) : void {
//     this.router.navigate(['/',jobId]);
//   }

// }
