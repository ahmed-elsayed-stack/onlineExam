import { AccountSetting } from './../../../core/components/account-setting/account-setting';
import { Component, inject, OnInit } from '@angular/core';
import { Authentication } from '../../../../../projects/auth/src/lib/authentication';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgClass } from '@angular/common';
import { InputErrorComponent } from '../../auth/components/input-error/input-error';
import { Router } from '@angular/router';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import Swal from 'sweetalert2';
import { FormButtonComponent } from "../../auth/components/form-button/form-button";




@Component({
  selector: 'app-my-profile',
  imports: [ReactiveFormsModule, NgClass, InputErrorComponent, AccountSetting, SweetAlert2Module, FormButtonComponent],
  templateUrl: './my-profile.html',
  standalone:true,
  styleUrl: './my-profile.scss',
})
export class MyProfile implements OnInit {

  private _authentication = inject(Authentication);
  private _FormBuilder = inject(FormBuilder);
  private _Router = inject(Router);
   isLoading: boolean = false;


    dataForm = {
    username: 'AhmedElsayed',
    firstName: 'Ahmed',
    lastName: 'zekeba',
    email: 'ahmedzekeba6@gmail.com',
    phone: '01091072539'
  }



  myAccountForm: FormGroup = this._FormBuilder.group({
    username: [null, [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
    firstName: [null, [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
    lastName: [null, [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
    email: [null, [Validators.required, Validators.email]],
    phone: [null, [Validators.required, Validators.pattern(/^\d+$/), Validators.maxLength(11)]],
  });
saveChanges() {
  this._authentication.editProfile(this.myAccountForm.value).subscribe({
    next: (res) => {
      this.isLoading = true
      if (res.message === "success") {
        console.log(res.user)
        this.dataForm = res.user;
        this.myAccountForm.patchValue(res.user);

        // Delay 2 seconds before navigate
        setTimeout(() => {
          this._Router.navigate(['/login']);
        }, 2000);
      }
    },
    error: (err)=>{
      this.isLoading = true
       console.log(err)
    }

  });
}

removeMyAccount() {
  Swal.fire({
    title: 'Are you sure you want to delete your account?',
    text: "this action is permanent and cannot be undone.",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#00335dc2',
    confirmButtonText: 'Yes, delete it!'
  }).then((result) => {
    if (result.isConfirmed) {
      // تنفيذ حذف الحساب
      this._authentication.deleteMyAccount().subscribe({
        next: (res) => {
          if(res.message === 'success'){
            console.log(res)
            localStorage.removeItem('userToken');
            Swal.fire(
              'Deleted!',
              'Your account has been deleted.',
              'success'
            );

            setTimeout(() => {
              this._Router.navigate(['/register']);
            }, 2000);
          }
        },
        error: (err) => console.log(err)
      });
    }
  });
}



   ngOnInit(): void {
  this._authentication.getProfileData().subscribe({
    next: (res) => {
      this.dataForm = res.user;
      this.myAccountForm.patchValue(res.user);
    },
    error: (err) => console.log(err)
  });
}

}
