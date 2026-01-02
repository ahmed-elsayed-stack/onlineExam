
  import { Component, inject } from '@angular/core';
  import { ExamsService } from '../../../core/services/exams-service';
  import { ActivatedRoute, RouterModule } from '@angular/router';
import { Header } from "../../../shared/rxjs-search/components/header/header";

  @Component({
    selector: 'app-exams',
    standalone: true,
    imports: [ Header],
    templateUrl: './exams.html',
    styleUrl: './exams.scss',
  })
  export class Exams {

    private _ExamsService = inject(ExamsService);
    private _ActivatedRoute = inject(ActivatedRoute);
    idExame:string | null = '';


   ngOnInit(): void {

        this._ActivatedRoute.paramMap.subscribe({
          next:(p)=>{
            console.log(p.get('id'));
            this.idExame = p.get('id');

            // logic Api
            this._ExamsService.getAllExamsBySubjects(this.idExame).subscribe({
              next:(res)=>{
                console.log(res);


              },
              error:(err)=>{
                console.log(err)
              }
            })


          }
        })
      }

  }
