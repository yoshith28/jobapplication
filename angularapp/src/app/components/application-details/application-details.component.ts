import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApplicationService } from 'src/app/services/application.service';
// import { Application } from 'src/app/models/application.model';
// import { Job } from 'src/app/models/job.model';
import { JobService } from 'src/app/services/job.service';

@Component({
  selector: 'app-application-details',
  templateUrl: './application-details.component.html',
  styleUrls: ['./application-details.component.css']
})


export class ApplicationDetailsComponent implements OnInit {

  jobId: number=null;
  errorMessage = '';
  jobDetails: any;

  

  selectedApplication : any = null;
  

  constructor(private route: ActivatedRoute,private jobService:JobService, private appService : ApplicationService) { }

  ngOnInit(): void {
    this.jobId = +this.route.snapshot.paramMap.get('id');
    console.log(this.jobId);
    
    
     this.fetchJobById();
  }

  fetchJobById(): void {

    this.jobService.getJobById(this.jobId).subscribe((data)=>{
      console.log(this.jobDetails.title);
      
      this.jobDetails = data;
      // this.selectedApplications = this.jobDetails.applicaions;
    });

  }

  // fetchJobs() {
  //   this.jobService.getJobById(this.jobId).subscribe((result)=>{
  //     this.job = result;
  
  //   });
  // }

  updateApplicationStatus(applicationId: number, newStatus: string): void {
    this.appService.getApplicationById(applicationId).subscribe((data)=>{
      this.selectedApplication = data;
      this.selectedApplication.status = newStatus;
      this.appService.updateApplication(applicationId, this.selectedApplication).subscribe((data)=>{
        alert("Status updated successfully.");
      });
    });
  }
}





// export class ApplicationDetailsComponent implements OnInit {

//   jobId : number= 0;
//   jobDetails : {
//     job : Job;
//     applications : Application[];
//   } = {
//     job : {
//       jobId : 0,
//       title: '',
//       description : '',
//       company: '',
//       location : ''
//     },
//     applications:[]
//   };
//   errorMessage : string = '';

//   constructor(private route : ActivatedRoute) { }

//   ngOnInit(): void {
//     this.jobId = +this.route.snapshot.paramMap.get('jobId');
//     this.fetchJobById(this.jobId);
//   }

//   fetchJobById(jobId) : void {
    
//     // try {
//     //   this.jobDetails = {
//     //     job: {
//     //       jobId: this.jobId,
//     //       title : 'Java Developer',
//     //       description : 'Java Knowledgable',
//     //       company : 'LtiMindtree',
//     //       location : 'Bhubaneshwar'
//     //     },
//     //     applications : [
//     //       {
//     //         applicationId: 1,
//     //         status: 'Interview Scheduled',
//     //         yearsOfExperience: 4,
//     //         skills: 'Java',
//     //         applicationDate: new Date('2025-01-01'),
//     //         locationPreference: 'Hyderabad'
//     //       }
//     //     ]
//     //   };
//     // }
//     // catch(error) {
//     // this.errorMessage = 'Failed to load job details. Please try agaib later.';
//     // }
//   }

//   updateApplicationsStatus(applicationId: number, newStatus: string) : void {
//     const application = this.jobDetails.applications.find(app => 
//       app.applicationId === applicationId);
//       if(application) {
//         application.status = newStatus;
//         //replace with service call to update backend
//         console.log(`Updated status for ${applicationId} to ${newStatus}`);
//       }
//       else {
//         this.errorMessage = 'Application not found.';
//       }
//   }
// }
