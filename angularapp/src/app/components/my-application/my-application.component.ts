import { Component, OnInit } from '@angular/core';
import { Job } from 'src/app/models/job.model';

@Component({
  selector: 'app-my-application',
  templateUrl: './my-application.component.html',
  styleUrls: ['./my-application.component.css']
})
export class MyApplicationComponent implements OnInit {

  jobs : Job[] = [];
  errorMessage : string = '';
  currentUserId : number | null = null;
  constructor() { }

  ngOnInit(): void {
    const userId = localStorage.getItem('userId');
    if(userId) {
      this.currentUserId = +userId;
      this.fetchJobsByUserId(this.currentUserId);
    }
    else {
      this.errorMessage = 'User ID not found in local storage';
    }
  }

  fetchJobsByUserId(userId : number) : void {

  }

}
