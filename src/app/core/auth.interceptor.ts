import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) =>
  next(
    req.clone({
      setHeaders: { Authorization: `Bearer ${environment.apiToken}` },
    }),
  );
