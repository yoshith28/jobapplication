import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
// import { Application } from 'src/app/models/application.model';
// import { Job } from 'src/app/models/job.model';
import { JobService } from 'src/app/services/job.service';

@Component({
  selector: 'app-application-details',
  templateUrl: './application-details.component.html',
  styleUrls: ['./application-details.component.css']
})


export class ApplicationDetailsComponent implements OnInit {

  jobId: number=0;
  errorMessage = '';
  jobDetails: any;
  //  = {
  //   id: 0,
  //   title: 'Java Developer',
  //   description: 'Responsible for backend development',
  //   company: 'TechCorp',
  //   location: 'Delhi',
  //   applications: [
  //     {
        
  //       id: 1,
  //       name: 'Ravi',
  //       email: 'ravi@gmail.com',
  //       mobile: '9876543210',
  //       experience: 2,
  //       skills: 'Java, Spring Boot',
  //       status: 'Applied'
  //     }
  //   ]
  // };

  constructor(private route: ActivatedRoute,private jobService:JobService) { }

  ngOnInit(): void {
    this.jobId = Number(this.route.snapshot.paramMap.get('jobId'));
    this.fetchJobById();
  }

  fetchJobById(): void {
    // later replace with JobService
    // currently static mock data

    this.jobService.getJobById(this.jobId).subscribe((data)=>{this.jobDetails = data})

  }

  updateApplicationStatus(applicationId: number, newStatus: string): void {
    const application = this.jobDetails.applications.find((app: any) => app.id === applicationId);
    if (application) {
      application.status = newStatus;
      // TODO: Call backend to persist update with JobService

      
    }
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
