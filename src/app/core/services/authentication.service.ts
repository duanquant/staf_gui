import {HttpClient, HttpHeaders} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Router} from '@angular/router';
import {BehaviorSubject, Observable, of} from 'rxjs';
import {decode} from './token.decorder';
import {environment} from 'src/environments/environment';
import {JwtHelperService} from '@auth0/angular-jwt';
// import { validateClaims } from '@okta/okta-auth-js';

const authenticationKey = 'JWTtoken';
const jwthelper = new JwtHelperService();
@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  isAuthenticated$ = new BehaviorSubject<boolean>(false);
  constructor(private httpClient: HttpClient) {}

  getJwtToken() {
    return localStorage.getItem('JWTtoken');
  }

  login(claims: any) {
    return this.httpClient.post(`${environment.baseUrl}/api/auth/login`, {
      email: claims.preferred_username,
      username: claims.name,
    });
  }

  getUserDetails(id:number){
    return this.httpClient
      .get(
        `${environment.baseUrl}/auth/user/${id}`);
  }
  isLoggedIn() {
    if (this.getJwtToken()) {
      this.isAuthenticated$.next(true);
    } else {
      this.isAuthenticated$.next(false);
    }
  }

  logout(): Observable<boolean> {
    //Remove the Token from localstorage
    this.isAuthenticated$.next(false);
    localStorage.removeItem(authenticationKey);
    localStorage.removeItem('userDetails');
    return of(true);
  }

  decodeJwtToken() {
    const jwt = this.getJwtToken();
    if (jwt) {
      return jwthelper.decodeToken(jwt);
    } else {
      return null;
    }
  }
}
