import { Component, OnInit, OnDestroy, Inject, ViewChild, ElementRef} from '@angular/core';
import { MsalService, MsalBroadcastService, MSAL_GUARD_CONFIG, MsalGuardConfiguration } from '@azure/msal-angular';
import { InteractionStatus, RedirectRequest } from '@azure/msal-browser';
import { Subject } from 'rxjs';
import { filter, takeUntil } from 'rxjs/operators';
import {Router} from '@angular/router';
import {AuthenticationService} from './core/services/authentication.service';
import {decode} from './core/services/token.decorder';

@Component({
  selector: 'staf-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit, OnDestroy  {
  title = 'STAF';
  isIframe = false;
  loginDisplayApp = false;
  isstaflogin = false;
  private authenticationKey = 'JWTtoken';
  private readonly _destroying$ = new Subject<void>();

  constructor(public router: Router, @Inject(MSAL_GUARD_CONFIG) private msalGuardConfig: MsalGuardConfiguration,
              private broadcastService: MsalBroadcastService,
              private authService: MsalService,
              private stafauthService: AuthenticationService,) { }
  
  ngOnInit() {
    this.isIframe = window !== window.parent && !window.opener;

    this.broadcastService.inProgress$
    .pipe(
      filter((status: InteractionStatus) => status === InteractionStatus.None),
      takeUntil(this._destroying$)
    )
    .subscribe(() => {
      this.setLoginDisplay("appp inProgress");
    })
  }
// login funtion for pop-up login
  // login() {
  //   this.authService.loginPopup()
  //     .subscribe({
  //       next: (result) => {
  //         console.log(result);
  //         this.authService.instance.setActiveAccount(result.account);
  //         this.setLoginDisplay();
  //         this.getJWTToken(result.idTokenClaims)
  //       },
  //       error: (error) => console.log(error)
  //     });
  // }

  getJWTToken(claims: any) {
    console.log("app getJWTToken")
    this.isstaflogin = this.stafauthService.isAuthenticated$.getValue()
    console.log(this.isstaflogin)
    if (this.isstaflogin == false){
      console.log(claims)
      this.stafauthService.login(claims).subscribe((data: any) => {
        if (data) {
          this.stafauthService.isAuthenticated$.next(true);
          localStorage.setItem(this.authenticationKey, data.token);
          decode(data.token);
          this.router.navigate(['/staf'], {replaceUrl: true});
        }
      });
    }
  }

  setLoginDisplay(fun: any) {
    console.log(fun);
    console.log(this.authService.instance.getActiveAccount());
    this.loginDisplayApp = this.authService.instance.getActiveAccount() ? true : false;
    console.log("setLoginDisplay app", this.loginDisplayApp);
    if (this.loginDisplayApp === false){
      this.signIn();
      console.log("iniinininini    sinsnsnsnsnsnsn");
    }
    else{
      this.getJWTToken(this.authService.instance.getActiveAccount()?.idTokenClaims);
    }
  }

  public async signIn() {
    console.log("signin....... app ");
    // await this.authService.instance.loginRedirect();
    this.getJWTToken({preferred_username: 'ashaji@impinj.com', name: 'Agney Shaji'});
    console.log("signin completed app");
  }

  ngOnDestroy(): void {
    this._destroying$.next(undefined);
    this._destroying$.complete();
  }

  // constructor(public router: Router) {}
}
