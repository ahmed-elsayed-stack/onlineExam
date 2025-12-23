import { InjectionToken, inject } from '@angular/core';

// InjectionToken للـ Base URL فقط
export const API_BASE_URL = new InjectionToken<string>('API_BASE_URL', {
  providedIn: 'root',
  factory: () => 'https://exam.elevateegy.com/api/v1'
});

// AuthEndPoint class مع Injection للـ Base URL
export class AuthEndPoint {
  // الحصول على Base URL من الـ InjectionToken
  private static getBaseUrl(): string {
    try {
      // محاولة الحصول على الـ Base URL من الـ injector
      return inject(API_BASE_URL);
    } catch (error) {
      // إذا فشل الـ injection نستخدم القيمة الافتراضية
      console.warn('API_BASE_URL injection failed, using default base URL');
      return 'https://exam.elevateegy.com/api/v1';
    }
  }

  // الحساب الديناميكي للـ URLs
  private static baseUrl = AuthEndPoint.getBaseUrl();  

  static readonly REGISTER = `${AuthEndPoint.baseUrl}/auth/signup`;
  static readonly LOGIN = `${AuthEndPoint.baseUrl}/auth/signin`;
  static readonly CHANGEpASSWORD = `${AuthEndPoint.baseUrl}/auth/changePassword`;
  static readonly DELETEMYACCOUNT = `${AuthEndPoint.baseUrl}/auth/deleteMe`;
  static readonly EDITPROFILE = `${AuthEndPoint.baseUrl}/auth/editProfile`;
  static readonly getProfileData = `${AuthEndPoint.baseUrl}/auth/profileData`;
  static readonly LOGOUT = `${AuthEndPoint.baseUrl}/auth/logout`;
  static readonly FORGOTPASSWORD = `${AuthEndPoint.baseUrl}/auth/forgotPassword`;
  static readonly VERIFYRESETCODE = `${AuthEndPoint.baseUrl}/auth/verifyResetCode`;
  static readonly RESETPASSWORD = `${AuthEndPoint.baseUrl}/auth/resetPassword`;
}
