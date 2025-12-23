import { HttpInterceptorFn } from '@angular/common/http';

export const headersInterceptor: HttpInterceptorFn = (req, next) => {

   const token = localStorage.getItem('userToken');
  if (token) {
    req = req.clone({
      setHeaders: { Token: token } // أو Authorization حسب ما السيرفر متوقع
    });
  }
  return next(req);
};
