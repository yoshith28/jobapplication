

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApplicationService } from 'src/app/services/application.service';

@Component({
  selector: 'app-job-application',
  templateUrl: './job-application.component.html',
  styleUrls: ['./job-application.component.css']
})
export class JobApplicationComponent implements OnInit {

  jobId: number = null;
  application: any={};
  successMessage = "";
  errormessage = "";

  constructor(private router:ActivatedRoute, private applicationService:ApplicationService ,private rt:Router) { }

  ngOnInit(): void {
    this.jobId = +this.router.snapshot.paramMap.get('jobId');
  }

  submitApplication(){
    this.application.jobId = this.jobId;
    this.applicationService.saveApplication(this.application, this.jobId).subscribe({
      next:()=>{
        this.successMessage = 'Application submitted successfully';
        this.rt.navigate(['/my-application']);
      }
    })
  }

  

}
