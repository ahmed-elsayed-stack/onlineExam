import { NgClass } from '@angular/common';
import { Component, inject, OnDestroy } from '@angular/core'; // أضف OnDestroy
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from "@angular/router";
import { Authentication } from '../../../../../../projects/auth/src/lib/authentication';
import { FormButtonComponent } from '../../components/form-button/form-button';
import { InputErrorComponent } from '../../components/input-error/input-error';
import { Subscription } from 'rxjs'; // أضف استيراد Subscription

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, NgClass, RouterLink, FormButtonComponent, InputErrorComponent],
  templateUrl: './register.html',
  standalone: true,
  styleUrl: './register.scss',
})
export class Register implements OnDestroy { // أضف implements OnDestroy

  private _FormBuilder = inject(FormBuilder);
  private _Authentication = inject(Authentication);
  private _Router = inject(Router);

  // أضف هذه المتغيرات
  isLoading: boolean = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;

  // متغير لتخزين الاشتراك
  private registerSubscription: Subscription | null = null;

  registerForm: FormGroup = this._FormBuilder.group({
    username: [null, [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
    firstName: [null, [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
    lastName: [null, [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
    email: [null, [Validators.required, Validators.email]],
    password: [null, [Validators.required, Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]],
    rePassword: [null],
    phone: [null, [Validators.required, Validators.pattern(/^\d+$/), Validators.maxLength(11)]],
  }, { validators: this.confirmPassword });

  confirmPassword(g: AbstractControl) {
    if (g.get('password')?.value === g.get('rePassword')?.value) {
      return null;
    } else {
      return { mismatch: true };
    }
  }

  registerSubmit() {
    // إعادة تعيين الرسائل
    this.errorMessage = null;
    this.successMessage = null;

    if (this.registerForm.valid) {
      this.isLoading = true;

      // إلغاء أي اشتراك سابق
      this.unsubscribe();

      // إرسال البيانات
      this.registerSubscription = this._Authentication.register(this.registerForm.value)
        .subscribe({
          next: (res) => {
            console.log(res);
            this.isLoading = false;

            if (res.message == "success") {
              this.successMessage = 'Registration successful! Redirecting to login...';

              setTimeout(() => {
                this._Router.navigate(['/login']);
              }, 2000);
            } else {
              this.errorMessage = res.message || 'Registration failed';
            }
          },
          error: (err) => {
            console.error('Registration error:', err);
            this.isLoading = false;
            this.errorMessage = err.error?.message || 'An error occurred during registration';

            // إضافة خطأ للـ form
            this.registerForm.setErrors({ apiError: true });
          },
          complete: () => {
            this.isLoading = false;
          }
        });
    } else {
      this.registerForm.setErrors({ mismatch: true });
      this.registerForm.markAllAsTouched();
      this.errorMessage = 'Please fill all required fields correctly';
    }
  }

  // دالة مساعدة لإلغاء الاشتراك
  private unsubscribe(): void {
    if (this.registerSubscription) {
      this.registerSubscription.unsubscribe();
      this.registerSubscription = null;
    }
  }

  ngOnDestroy(): void {
    this.unsubscribe();
  }
}
