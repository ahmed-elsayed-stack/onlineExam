import { Authentication } from './../../../../../../projects/auth/src/lib/authentication';
import { NgClass } from '@angular/common';
import { Component, inject, OnDestroy } from '@angular/core'; // أضف OnDestroy
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from "@angular/router";
import { FormButtonComponent } from '../../components/form-button/form-button';
import { InputErrorComponent } from '../../components/input-error/input-error';
import { Auth } from '../../services/auth';
import { Subscription } from 'rxjs'; // أضف استيراد Subscription

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, NgClass, RouterLink, FormButtonComponent, InputErrorComponent ],
  templateUrl: './login.html',
  standalone: true,
  styleUrl: './login.scss',
})
export class Login implements OnDestroy { // أضف implements OnDestroy

  private _FormBuilder = inject(FormBuilder);
  private _Authentication = inject(Authentication);
  private _Router = inject(Router);
  private _auth = inject(Auth);
  isLoading:boolean = false;

  // أضف متغير لتخزين الاشتراك
  private loginSubscription: Subscription | null = null;

  loginForm: FormGroup = this._FormBuilder.group({
    email: [null, [Validators.required, Validators.email]],
    password: [null, [Validators.required, Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]],
  });

  loginSubmit() {
    if (this.loginForm.valid) {
      this.isLoading = true;
      // إلغاء الاشتراك السابق إذا كان موجوداً
      if (this.loginSubscription) {
        this.loginSubscription.unsubscribe();
      }


      // حفظ المرجع الجديد للاشتراك
      this.loginSubscription = this._Authentication.login(this.loginForm.value).subscribe({
        next: (res) => {
          console.log(res);
           this.isLoading = false

          if (res.message == "success") {


            setTimeout(() => {
  // 1- save userToken
  localStorage.setItem('userToken', res.token);

  // 2- jwtDecode
  this._auth.saveUserData();

  // 3- التوجيه إلى صفحة AuthLayout
  this._Router.navigate(['/home']);
  // أو إذا كان لديك مسار محدد للـ AuthLayout:
  // this._Router.navigate(['/auth']);
}, 2000);

          }
        },
        error: (err) => {
           this.isLoading = false
          console.error('Login error:', err);
          // يمكنك إضافة معالجة الأخطاء هنا

        }
      });
    } else {
      this.loginForm.setErrors({ mismatch: true });
      this.loginForm.markAllAsTouched();
    }
  }

  // أضف دالة ngOnDestroy
  ngOnDestroy(): void {
    // إلغاء الاشتراك عند تدمير المكون
    if (this.loginSubscription) {
      this.loginSubscription.unsubscribe();
      this.loginSubscription = null;
    }
  }
}
