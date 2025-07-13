import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Job } from 'src/app/models/job.model';

@Component({
  selector: 'app-job-list',
  templateUrl: './job-list.component.html',
  styleUrls: ['./job-list.component.css']
})
export class JobListComponent implements OnInit {

  jobs : Job[] = [];
  errorMessage : string = '';
  userRole : string = '';
  constructor(private router : Router) { }

  ngOnInit(): void {
    this.userRole = localStorage.getItem('userRole') || '';
    this.loadJobs();
  }
  loadJobs(): void {

  }

  navigateToApplicationDeatils(jobId : number) {
    this.router.navigate(['/',jobId]);
  }

  deleteJob(jobId : number) : void {

  }

  updateJob(id : number) {
    this.router.navigate(['/add-job',id]);
  }
  

}
