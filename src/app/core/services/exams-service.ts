import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../invironments/environment';

@Injectable({
  providedIn: 'root',
})
export class ExamsService {

  private _HttpClient = inject(HttpClient);

  getAllExamsBySubjects(id:string | null):Observable<any>{
    return this._HttpClient.get(`${environment.baseUrl}/api/v1/exams?subject=${id}`)
  }

}
