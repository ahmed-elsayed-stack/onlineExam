import { Component, inject, OnInit, signal } from '@angular/core';
import { Subjects } from '../../../core/services/subjects';
import { Isubjects } from '../../../core/interfaces/isubjects';


@Component({
  selector: 'app-home',
  imports: [],
  standalone: true,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {

  _SubjectsService = inject(Subjects);
  subjectsList = signal<Isubjects[]>([]);


  ngOnInit(): void {
      this._SubjectsService.getAllSubjects().subscribe({
        next:(res)=>{
          console.log(res);
          this.subjectsList.set(res.subjects)
        },
        error:(err)=>{
          console.log(err)
        }
      })
  }

}
