import {HttpClientModule} from '@angular/common/http';
import {CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import {ComponentFixture, fakeAsync, TestBed} from '@angular/core/testing';
import {Router} from '@angular/router';
import {RouterTestingModule} from '@angular/router/testing';
import {OktaAuthModule, OKTA_AUTH, OKTA_CONFIG} from '@okta/okta-angular';
import {OktaAuth} from '@okta/okta-auth-js';
import {AuthenticationService} from '../../services/authentication.service';

import {HeaderComponent} from './header.component';

xdescribe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;
  let router: Router;
  let authService: AuthenticationService;
  // let selectedModule = '';
  // let moduleList = [
  //   {label: 'STAF Testing', value: 'staf'},
  //   {label: 'STAF Fixture Control', value: 'fixture'},
  // ];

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
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      declarations: [HeaderComponent],
      providers: [AuthenticationService, {provide: OKTA_CONFIG, useValue: {oktaAuth: oktaAuth}}],
    }).compileComponents();
    router = TestBed.inject(Router);
    authService = TestBed.inject(AuthenticationService);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should redirect to staf page on button click', () => {
    component.selectedModule = 'staf';
    const navigateSpy = spyOn(router, 'navigate');
    component.showHome();
    expect(navigateSpy).toHaveBeenCalledWith(['/staf']);
  });
  it('should redirect to fixture control page on button click', () => {
    component.selectedModule = 'fixture-control';
    const navigateSpy = spyOn(router, 'navigate');
    const button = fixture.debugElement.nativeElement.querySelector('.show-home');
    component.showHome();
    expect(navigateSpy).toHaveBeenCalledWith(['/fixture-control']);
  });
  it('should logout on button click', () => {
    const button = fixture.debugElement.nativeElement.querySelector('.logout');
    component.logout();
  });
});
