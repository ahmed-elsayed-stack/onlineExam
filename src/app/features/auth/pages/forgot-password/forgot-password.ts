import { Component, inject, OnDestroy, OnInit, signal, computed } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from "@angular/router";
import { Authentication } from '../../../../../../projects/auth/src/lib/authentication';
import { CommonModule } from '@angular/common';
import { FormButtonComponent } from '../../components/form-button/form-button';
import { InputErrorComponent } from '../../components/input-error/input-error';
import { Auth } from '../../services/auth';
import { Subscription, timer } from 'rxjs';

@Component({
  selector: 'app-forgot-password',
  imports: [ReactiveFormsModule, RouterLink, FormButtonComponent, InputErrorComponent, CommonModule],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.scss',
})
export class ForgotPassword implements OnDestroy, OnInit {

  private _FormBuilder = inject(FormBuilder);
  private _Authentication = inject(Authentication);
  private _Router = inject(Router);
  private _auth = inject(Auth);

  // استخدام signals للتفاعلية
  step = signal<number>(1);
  canResendOtp = signal<boolean>(true);
  resendTimer = signal<number>(0);
  isLoading = signal<boolean>(false);
  errorMessage = signal<string | null>(null);

  // computed property للوقت المنسق
  formattedTimer = computed(() => {
    const timerValue = this.resendTimer();
    const minutes = Math.floor(timerValue / 60);
    const seconds = timerValue % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  });

  // Forms
  verifyEmail: FormGroup = this._FormBuilder.group({
    email: [null, [Validators.required, Validators.email]]
  });

  verifyCode: FormGroup = this._FormBuilder.group({
    resetCode: [null, [Validators.required, Validators.pattern(/^[0-9]{6}$/)]]
  });

  resetPassword: FormGroup = this._FormBuilder.group({
    email: [null, [Validators.required, Validators.email]],
    newPassword: [null, [Validators.required, Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]],
  });

  // Subscriptions
  private subscriptions: Subscription = new Subscription();
  private timerSubscription: Subscription | null = null;

  ngOnInit(): void {
    // تحميل حالة المؤقت إذا كانت محفوظة
    this.loadTimerState();
  }

  // 🔧 الدوال الجديدة للتحقق من كلمة المرور
  hasUppercase(): boolean {
    const password = this.resetPassword.get('newPassword')?.value;
    return /[A-Z]/.test(password);
  }

  hasLowercase(): boolean {
    const password = this.resetPassword.get('newPassword')?.value;
    return /[a-z]/.test(password);
  }

  hasNumber(): boolean {
    const password = this.resetPassword.get('newPassword')?.value;
    return /[0-9]/.test(password);
  }

  hasSpecialChar(): boolean {
    const password = this.resetPassword.get('newPassword')?.value;
    return /[#?!@$%^&*-]/.test(password);
  }

  isLongEnough(): boolean {
    const password = this.resetPassword.get('newPassword')?.value;
    return password?.length >= 8;
  }

  verifyEmailSubmit(): void {
    if (this.verifyEmail.invalid) return;

    const emailValue = this.verifyEmail.get('email')?.value;
    this.resetPassword.get('email')?.patchValue(emailValue);

    this.isLoading.set(true);
    this.errorMessage.set(null);

    const sub = this._Authentication.forgotPassword(this.verifyEmail.value).subscribe({
      next: (res: any) => {  // أضف type annotation
        this.isLoading.set(false);
        console.log(res);

        if (res.message == "success") {
          this.step.set(2);
          this.startResendTimer();
        } else {
          this.errorMessage.set(res.message || 'Failed to send verification code');
        }
      },
      error: (err: any) => {  // أضف type annotation
        this.isLoading.set(false);
        console.error(err);
        this.errorMessage.set(err.error?.message || 'An error occurred');
      }
    });

    this.subscriptions.add(sub);
  }

  verifyCodeSubmit(): void {
    if (this.verifyCode.invalid) return;

    this.isLoading.set(true);
    this.errorMessage.set(null);

    const sub = this._Authentication.verifyResetcode(this.verifyCode.value).subscribe({
      next: (res: any) => {  // أضف type annotation
        this.isLoading.set(false);
        console.log(res);

        if (res.status == "Success") {
          this.step.set(3);
          this.stopTimer();
        } else {
          this.errorMessage.set(res.message || 'Invalid verification code');
        }
      },
      error: (err: any) => {  // أضف type annotation
        this.isLoading.set(false);
        console.error(err);
        this.errorMessage.set(err.error?.message || 'Verification failed');
      }
    });

    this.subscriptions.add(sub);
  }

  resetPasswordSubmit(): void {
    if (this.resetPassword.invalid) return;

    this.isLoading.set(true);
    this.errorMessage.set(null);

    const sub = this._Authentication.resetPassword(this.resetPassword.value).subscribe({
      next: (res: any) => {  // أضف type annotation
        this.isLoading.set(false);
        console.log(res);

        if (res.message === "success") {
          localStorage.setItem('userToken', res.token);
          this._auth.saveUserData();
          this._Router.navigate(['/blank']);
        } else {
          this.errorMessage.set(res.message || 'Password reset failed');
        }
      },
      error: (err: any) => {  // أضف type annotation
        this.isLoading.set(false);
        console.error(err);
        this.errorMessage.set(err.error?.message || 'Reset password failed');
      }
    });

    this.subscriptions.add(sub);
  }

  // Resend OTP Function - استخدام forgotPassword كبديل
  resendOtp(): void {
    if (!this.canResendOtp()) return;

    const email = this.verifyEmail.get('email')?.value;
    if (!email) {
      this.errorMessage.set('Email is required');
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set(null);
    this.canResendOtp.set(false);
    this.resendTimer.set(60);

    // 🔧 استخدام forgotPassword كبديل إذا لم يكن resendOtp موجود
    const requestData = { email };
    const sub = this._Authentication.forgotPassword(requestData).subscribe({
      next: (res: any) => {  // أضف type annotation
        this.isLoading.set(false);
        console.log('OTP resent successfully:', res);

        if (res.message === "success") {
          this.startResendTimer();
          // يمكن إضافة رسالة نجاح
          this.errorMessage.set(null);
        } else {
          this.canResendOtp.set(true);
          this.resendTimer.set(0);
          this.errorMessage.set(res.message || 'Failed to resend OTP');
        }
      },
      error: (err: any) => {  // أضف type annotation
        this.isLoading.set(false);
        console.error('Failed to resend OTP:', err);
        this.canResendOtp.set(true);
        this.resendTimer.set(0);
        this.errorMessage.set(err.error?.message || 'Failed to resend OTP');
      }
    });

    this.subscriptions.add(sub);
  }

  // Timer Functions
  private startResendTimer(): void {
    this.canResendOtp.set(false);
    this.resendTimer.set(60);
    this.saveTimerState();

    this.stopTimer();

    this.timerSubscription = timer(0, 1000).subscribe({
      next: (elapsedSeconds: number) => {
        const remaining = 60 - elapsedSeconds;
        this.resendTimer.set(remaining);

        if (remaining <= 0) {
          this.canResendOtp.set(true);
          this.stopTimer();
          localStorage.removeItem('otpTimer');
        }
      }
    });
  }

  private stopTimer(): void {
    if (this.timerSubscription) {
      this.timerSubscription.unsubscribe();
      this.timerSubscription = null;
    }
  }

  // Save/Load Timer State
  private saveTimerState(): void {
    const timerData = {
      endTime: Date.now() + (this.resendTimer() * 1000),
      email: this.verifyEmail.get('email')?.value
    };
    localStorage.setItem('otpTimer', JSON.stringify(timerData));
  }

  private loadTimerState(): void {
    const saved = localStorage.getItem('otpTimer');
    if (saved) {
      try {
        const { endTime, email } = JSON.parse(saved);
        const currentEmail = this.verifyEmail.get('email')?.value;

        if (email === currentEmail) {
          const remaining = Math.max(0, Math.floor((endTime - Date.now()) / 1000));
          if (remaining > 0) {
            this.resendTimer.set(remaining);
            this.canResendOtp.set(false);
            this.startResendTimer();
          }
        }
      } catch (err: any) {
        console.error('Error loading timer state:', err);
        localStorage.removeItem('otpTimer');
      }
    }
  }

  ngOnDestroy(): void {
    this.subscriptions.unsubscribe();
    this.stopTimer();
  }
}
