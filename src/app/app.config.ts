import { provideAnimations } from '@angular/platform-browser/animations';
import { ToastConfigModule } from './../../toast.config';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners, provideZoneChangeDetection, ErrorHandler } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { headersInterceptor } from './core/interceptors/headers-interceptor';


export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'top',
        anchorScrolling: 'enabled'
      })
      // جرب تعطيل withViewTransitions() في البداية
    ),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch(), withInterceptors([headersInterceptor])),
    importProvidersFrom(
      ReactiveFormsModule,
      ToastConfigModule,
      SweetAlert2Module.forRoot()
    ),
    provideAnimations(),
    { provide: ErrorHandler, useClass:ErrorHandler } // ErrorHandler مضبوط
    ,
    
  ]

};
