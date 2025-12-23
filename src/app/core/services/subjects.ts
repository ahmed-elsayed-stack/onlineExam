import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../invironments/environment';

@Injectable({
  providedIn: 'root',
})
export class Subjects {

  private _HttpClient = inject(HttpClient);

  getAllSubjects():Observable<any>{
    return this._HttpClient.get(`${environment.baseUrl}/api/v1/subjects` ,
    
    )
  }

   getsingleSubject(id:string):Observable<any>{
    return this._HttpClient.get(`${environment.baseUrl}/api/v1/subjects${id}`)
  }

}
