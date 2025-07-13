import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Job } from 'src/app/models/job.model';

@Component({
  selector: 'app-application-details',
  templateUrl: './application-details.component.html',
  styleUrls: ['./application-details.component.css']
})
export class ApplicationDetailsComponent implements OnInit {

  jobId : number= 0;
  jobDetails : Job | null = null;
  errorMessage : string = '';

  constructor(private route : ActivatedRoute) { }

  ngOnInit(): void {
    this.jobId = +this.route.snapshot.paramMap.get('jobId');
    this.fetchJobById();
  }

  fetchJobById() : void {
    try {
      this.jobDetails= {
        
      }
    }
    catch(error) {
    
    }
  }
  

}
