import {HttpClientModule} from '@angular/common/http';
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {RouterTestingModule} from '@angular/router/testing';
import {OktaAuthModule, OktaAuthStateService, OKTA_CONFIG} from '@okta/okta-angular';
import {OktaAuth} from '@okta/okta-auth-js';
import {AuthenticationService} from '../core/services/authentication.service';

import {LoginComponent} from './login.component';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  const oktaAuth = new OktaAuth({
    issuer: 'https://impinj.okta.com',
    clientId: '0oavvxud2f7C0nuv20x7',
    redirectUri: window.location.origin + '/sso/acs_url',
    cookies: {
      secure: false,
    },
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientModule, RouterTestingModule, OktaAuthModule],
      declarations: [LoginComponent],
      providers: [
        AuthenticationService,
        OktaAuthStateService,
        {provide: OKTA_CONFIG, useValue: {oktaAuth: oktaAuth}},
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
