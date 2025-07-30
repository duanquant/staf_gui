import {HttpClientModule} from '@angular/common/http';
import {TestBed} from '@angular/core/testing';
import {RouterTestingModule} from '@angular/router/testing';
import {OktaAuthModule, OktaAuthStateService, OKTA_CONFIG} from '@okta/okta-angular';
import {OktaAuth} from '@okta/okta-auth-js';

import {AuthInterceptor} from './auth.interceptor';

describe('AuthInterceptor', () => {
  const oktaAuth = new OktaAuth({
    issuer: 'https://impinj.okta.com',
    clientId: '0oavvxud2f7C0nuv20x7',
    redirectUri: window.location.origin + '/sso/acs_url',
    cookies: {
      secure: false,
    },
  });
  beforeEach(() =>
    TestBed.configureTestingModule({
      imports: [HttpClientModule, RouterTestingModule, OktaAuthModule],
      providers: [
        AuthInterceptor,
        OktaAuthStateService,
        {provide: OKTA_CONFIG, useValue: {oktaAuth: oktaAuth}},
      ],
    })
  );

  it('should be created', () => {
    const interceptor: AuthInterceptor = TestBed.inject(AuthInterceptor);
    expect(interceptor).toBeTruthy();
  });
});
