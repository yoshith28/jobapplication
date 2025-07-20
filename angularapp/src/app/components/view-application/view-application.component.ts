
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

  // fetchJobs(): void {
  //   try {
  //     this.appService.getAllApplications().subscribe((res)=>{
  //       // this.jobs = res;
  //       this.applications = res;
  //     });

  //     // Here, mock data is used; later replace with JobService call
  //   } catch (err) {
  //     this.errorMessage = 'Failed to load jobs.';
  //   }
  // }

  viewJobDetails(jobId: number): void {
    console.log("view application jobId" + jobId);
    
    this.router.navigate(['/application-details', jobId]);
  }

  fetchJobs() {
    this.jobService.getAllJobs().subscribe((result)=>{
      this.jobs = result;
      // let sourceData = result;
      // this.jobs = result;
      // for(let job of sourceData) {
      //   let applications = job.applications;
      //   console.log(applications);
        
      //   for(let app of applications) {
      //     this.results.push({...app, jobTitle : job.title});
      //   }
      // }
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
