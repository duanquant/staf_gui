import {Component, OnInit, Inject} from '@angular/core';
import {ResolveEnd, Router} from '@angular/router';
// import { OKTA_AUTH } from '@okta/okta-angular';
// import { OktaAuth } from '@okta/okta-auth-js';
import { take } from 'rxjs';
import {AuthenticationService} from '../../services/authentication.service';
import { MsalService } from '@azure/msal-angular';
@Component({
  selector: 'staf-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent implements OnInit {
  user_name = '';
  selectedModule = '';
  moduleList = [
    {label: 'STAF Testing', value: 'staf'},
    {label: 'STAF Fixture Control', value: 'fixture'},
  ];
  constructor(private router: Router, 
              public authService: AuthenticationService,
              // @Inject(OKTA_AUTH) private _oktaAuth: OktaAuth
              private msalService: MsalService,
              ) {
    
  }

  ngOnInit() {
    this.router.events.subscribe((routerData) => {
      if (routerData instanceof ResolveEnd) {
        if (routerData.url.includes('fixture-control')) {
          this.selectedModule = 'fixture';
        } else {
          this.selectedModule = 'staf';
        }
      }
    });
    this.authService.isLoggedIn();

    this.getUserDetails();
    
  }
  getUserDetails(){
    if (this.authService.decodeJwtToken() != null) {
      this.authService
        .getUserDetails(this.authService.decodeJwtToken().identity)
        .pipe(take(1))
        .subscribe({
          next: (data: any) => {
            this.user_name = data.username;
          }
        });
      }
      else
      {
        this.authService.decodeJwtToken()
      }
  }
  showHome() {
    if (this.selectedModule === 'staf') {
      this.router.navigate(['/staf'], {replaceUrl: true});
    } else {
      this.router.navigate(['/fixture-control'], {replaceUrl: true});
    }
  }

  public async logout() {
    this.authService.logout();
    this.msalService.logoutRedirect();
    // this._oktaAuth.tokenManager.clear();
    this.authService.logout();
    // await this._oktaAuth.signOut();
  }
}

