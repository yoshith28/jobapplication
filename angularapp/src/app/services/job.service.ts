import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
// import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class JobService {


   baseUrl = 'https://8080-aeecdbdbcb329136753cdfbcccefone.project.examly.io/api/jobs';

   
  //  baseUrl = "http://localhost:8080/api/jobs";  

  constructor(private http: HttpClient) { }

  getAllJobs(): Observable<any[]> {           //called
    return this.http.get<any[]>(`${this.baseUrl}`);
  }

  getJobById(id: number): Observable<any> {             //called
    return this.http.get<any>(`${this.baseUrl}/${id}`);
  }

  getJobsByUserId(userId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/user/${userId}`);
  }

  createJob(job: any): Observable<any> {          //called
    return this.http.post(`${this.baseUrl}`, job);
  }

  updateJob(id: number, job: any): Observable<any> {    //called
    return this.http.put(`${this.baseUrl}/${id}`, job);
  }

  deleteJob(id: number): Observable<any> {      //called
    return this.http.delete(`${this.baseUrl}/${id}`);
  }

  
}

