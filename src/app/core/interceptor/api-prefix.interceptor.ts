import {Injectable} from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse,
} from '@angular/common/http';
import {Observable, tap} from 'rxjs';
import {AuthenticationService} from '../services/authentication.service';
import {Router} from '@angular/router';

@Injectable()
export class ApiPrefixInterceptor implements HttpInterceptor {
  constructor(public authService: AuthenticationService, private router: Router) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<any>> {
    request = request.clone({url: request.url});
    if (this.authService.getJwtToken()) {
      request = this.addToken(request);
    }
    return next.handle(request).pipe(
      tap({
        // eslint-disable-next-line @typescript-eslint/no-empty-function
        next: () => {},
        error: (err) => {
          if (err instanceof HttpErrorResponse) {
            if (err.status === 401) {
              this.logout();
            }
          }
        },
      })
    );
  }
  private addToken(request: HttpRequest<any>) {
    return request.clone({
      setHeaders: {
        Authorization: `Bearer ${this.authService.getJwtToken()}`,
      },
    });
  }
  logout() {
    this.authService.logout().subscribe(() => this.router.navigate(['/login'], {replaceUrl: true}));
  }
}
