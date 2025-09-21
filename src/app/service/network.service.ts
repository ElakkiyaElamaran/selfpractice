import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Student } from '../models/student';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class NetworkService {

  apiUrl="https://ec2-13-201-71-95.projects.wecreateproblems.com/proxy/9000/student";
  constructor(private http:HttpClient) 
  { 
    
  }
  add(stud:Student):Observable<any>
  {
    return this.http.post<any>(this.apiUrl,stud);
  }
  getAll():Observable<any>
  {
    return this.http.get(this.apiUrl);
  }


}
