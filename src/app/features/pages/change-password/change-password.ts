import { Component, inject } from '@angular/core';
import { AccountSetting } from "../../../core/components/account-setting/account-setting";
import { AbstractControl, FormBuilder, FormGroup, FormsModule, Validators, ReactiveFormsModule } from '@angular/forms';
import { Authentication } from '../../../../../projects/auth/src/lib/authentication';
import { Router } from '@angular/router';
import { NgClass } from '@angular/common';
import { FormButtonComponent } from "../../auth/components/form-button/form-button";
import { InputErrorComponent } from "../../auth/components/input-error/input-error";


@Component({
  selector: 'app-change-password',
  imports: [AccountSetting, NgClass, FormsModule, FormButtonComponent, InputErrorComponent, ReactiveFormsModule],
  templateUrl: './change-password.html',
  styleUrl: './change-password.scss',
})
export class ChangePassword {

  private _authentication = inject(Authentication);
  private _FormBuilder = inject(FormBuilder);
  private _Router = inject(Router);
  isLoading:boolean  = false

  changepasswordForm: FormGroup = this._FormBuilder.group({
    oldPassword: [null, [Validators.required, Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]],
    password: [null, [Validators.required, Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]],
    rePassword: [null, [Validators.required]],

  } , {validators:this.confirmPassword});

  confirmPassword( g:AbstractControl ){

    if(g.get('password')?.value === g.get('rePassword')?.value){
      return null
    }else{
      return {mismatch:true}
    }

  }

  changeMyPassword(){
  if(this.changepasswordForm.valid){
    this.isLoading = true
      this._authentication.changePassword(this.changepasswordForm.value).subscribe({
      next:(res)=>{
        this.isLoading = false
        if(res.message === "success"){
          setTimeout(() => {
          this._Router.navigate(['/login'])
          }, 2000);
        }
        console.log(res)
      } ,
      error:(err)=>{
        this.isLoading = false
        console.log(err)
      }
    })
  }
  }
}
