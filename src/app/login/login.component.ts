import {AfterViewInit, Component, ElementRef, Inject, OnInit, ViewChild} from '@angular/core';
import {Router} from '@angular/router';
import { MsalBroadcastService, MsalService } from '@azure/msal-angular';
import { AuthenticationResult, EventMessage, EventType, InteractionStatus } from '@azure/msal-browser';
import {Observable, Subject, filter, map, of, takeUntil} from 'rxjs';
import {AuthenticationService} from '../core/services/authentication.service';
import {decode} from '../core/services/token.decorder';

@Component({
  selector: 'staf-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit, AfterViewInit {
  private authenticationKey = 'JWTtoken';
  public isAuthenticated$!: Observable<boolean>;
  loading = true;
  loginDisplay = false;
  // @ViewChild('autoClickButton', {static: false}) autoClickButton!: ElementRef;
  private readonly _destroying$ = new Subject<void>();

  constructor(
    public router: Router,
    private authService: AuthenticationService,
    private msalService: MsalService,
    private msalBroadcastService: MsalBroadcastService
  ) {}

  public ngOnInit(): void {
    this.msalBroadcastService.msalSubject$
      .pipe(
        filter((msg: EventMessage) => msg.eventType === EventType.LOGIN_SUCCESS|| msg.eventType === EventType.SSO_SILENT_SUCCESS),
      )
      .subscribe((result: EventMessage) => {
        const payload = result.payload as AuthenticationResult;
        console.log("const payload",  payload);
        this.msalService.instance.setActiveAccount(payload.account);
        this.setLoginDisplay("loginnnnnnnnn");
        // this.getJWTToken(this.msalService.instance.getActiveAccount()?.idTokenClaims);
      });
    
    this.msalBroadcastService.inProgress$
      .pipe(
        filter((status: InteractionStatus) => status === InteractionStatus.None),
      )
      .subscribe(() => {
        this.setLoginDisplay("progrsssss");
      })
  }

  ngAfterViewInit(): void {
    // if (this.autoClickButton) {
    //   // Access the nativeElement when it exists
    //   this.autoClickButton.nativeElement.click();
    // }
  }

  public async f() {
    console.log("signin....................")
    this.loading = false;
    await this.msalService.instance.loginRedirect();
    console.log("signin completed")
  }

  setLoginDisplay(fun: any) {
    console.log(fun);
    console.log(this.msalService.instance.getActiveAccount());
    this.loginDisplay = this.msalService.instance.getActiveAccount() ? true : false;
    console.log("setLoginDisplay login", this.loginDisplay);
    // if (this.loginDisplay == true){
    //   this.getJWTToken(this.msalService.instance.getActiveAccount().idTokenClaims);
    // }
    // else{
    //   this.signIn();
    // }
  }

  getJWTToken(claims: any) {
    console.log("login getJWTToken in");
    console.log(this.authService.isAuthenticated$.getValue());
    console.log(claims);
    this.authService.login(claims).subscribe((data: any) => {
      if (data) {
        this.authService.isAuthenticated$.next(true);
        localStorage.setItem(this.authenticationKey, data.token);
        decode(data.token);
        this.router.navigate(['/staf'], {replaceUrl: true});
      }
    });
  }
}
