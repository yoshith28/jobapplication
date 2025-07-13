import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Job } from 'src/app/models/job.model';

@Component({
  selector: 'app-view-application',
  templateUrl: './view-application.component.html',
  styleUrls: ['./view-application.component.css']
})
export class ViewApplicationComponent implements OnInit {

  jobs : Job[] = [{
    jobId : 0,
    title : '',
    description : '',
    company : '',
    location : ''
  }];
  errorMessage : string = '';

  constructor(private router : Router) { }

  ngOnInit(): void {
    this.fetchJobs();
  }
  fetchJobs() {
    
  }
  

}
