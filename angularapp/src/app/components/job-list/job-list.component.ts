import { Component, OnInit } from '@angular/core';
import { Job } from 'src/app/models/job.model';

@Component({
  selector: 'app-job-list',
  templateUrl: './job-list.component.html',
  styleUrls: ['./job-list.component.css']
})
export class JobListComponent implements OnInit {

  jobs : Job[] = [{
    jobId : 0,
    title : '',
    description : '',
    company : '',
    location : ''
  }];
  constructor() { }

  ngOnInit(): void {
  }

}
