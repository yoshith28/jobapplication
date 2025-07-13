import { Component, OnInit } from '@angular/core';
import { Job } from 'src/app/models/job.model';

@Component({
  selector: 'app-add-job',
  templateUrl: './add-job.component.html',
  styleUrls: ['./add-job.component.css']
})
export class AddJobComponent implements OnInit {

  job : Job = {
    jobId : 0,
    title : '',
    description : '',
    company : '',
    location : ''
  };
  successMessage : string='';
  errorMessage : string='';
  isEditMode : boolean=false;
  constructor(private route : ActivatedRoute) { }

  ngOnInit(): void {
  }

}
