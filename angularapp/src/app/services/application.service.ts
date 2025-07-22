import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {

  public baseUrl = 'https://8080-aeecdbdbcb329136753cdfbcccefone.project.examly.io/api/applications';  //'http://localhost:8080/api/applications';

  constructor(private http: HttpClient) { }

  getAllApplications(): Observable<any> {
    return this.http.get(`${this.baseUrl}`);
  }

  getApplicationById(id: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/${id}`);
  }

  saveApplication(application:any, jobId: number): Observable<any> {
    const userId = localStorage.getItem('userId');
    return this.http.post(`${this.baseUrl}/${jobId}/${userId}`, application);
  }

  getApplicationsByUserId(userId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/user/${userId}`);
  }

  updateApplication(id: number, application: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/status/${id}`, application);
  }

  deleteApplication(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

 
}


// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root'
// })
// export class ApplicationService {

//   constructor() { }
// }
