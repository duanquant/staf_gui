import {Injectable} from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import {Observable} from 'rxjs';
import {AuthenticationService} from '../services/authentication.service';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationGuard implements CanActivate {
  constructor(private authService: AuthenticationService, private router: Router) {}
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    // let isAuthenticated = this.authService.getJwtToken();
    // if (!isAuthenticated) {
    //   this.router.navigate(['/login']);
    // }
    // return true;
    if (this.authService.getJwtToken()) {
      return true;
    } else {
      this.router.navigate(['login']);
      return false;
    }
  }
}
