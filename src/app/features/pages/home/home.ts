import { Component, inject, OnInit, signal } from '@angular/core';
import { Subjects } from '../../../core/services/subjects';
import { Isubjects } from '../../../core/interfaces/isubjects';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-home',
  imports: [ RouterLink],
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
