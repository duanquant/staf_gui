import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { StafListingService } from 'src/app/core/services/staf-listing.service';
import {of, throwError} from 'rxjs';
import {ConfirmationService} from 'primeng/api';

import { TestProfileListComponent } from './test-profile-list.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { AuthenticationService } from 'src/app/core/services/authentication.service';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';

describe('TestProfileListComponent', () => {
  let component: TestProfileListComponent;
  let fixture: ComponentFixture<TestProfileListComponent>;
  let stafListingService: StafListingService;
  let authenticationService: AuthenticationService;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TestProfileListComponent ],
      imports: [HttpClientTestingModule, RouterTestingModule],
      providers: [StafListingService]
    })
    .compileComponents();
    stafListingService = TestBed.inject(StafListingService);
    authenticationService = TestBed.inject(AuthenticationService);
    router = TestBed.inject(Router);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TestProfileListComponent);
    component = fixture.componentInstance;
    spyOn(authenticationService, 'decodeJwtToken').and.returnValue({identity: 1});
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should call loadProfileList and set loading value', fakeAsync(() => {
    const Response = {
      total_rows: 10,
      results: [{
        fixture_name:'taf seattle lab 1.7 fixture1',
        profile_name: 'test1', 
        test_suits:[
          {
              "region": "FCC",
              "id": 7,
              "reader": "R807",
              "test_suite": "test_suit_9_4",
              "test_type": "BER.single_interferer",
              "sub_test_suite": "sub_test_suit_9_0",
              "profile_id": 107,
              "created_at": null
          }
        ]
      }],
    };
    spyOn(stafListingService, 'getProfileList').and.returnValue(of(Response));
    component.loadProfileList({first: 0, rows: 5, sortField: "user", sortOrder: 1});
    tick(2000);
    for(let i=0;i<component.testProfileList.length;i++){
      if(component.testProfileList[i].test_suits.length){
        component.testProfileList[i]['test_suite_list'] = [...new Set(component.testProfileList[i].test_suits.map((item:any) => item.test_suite))];
        component.testProfileList[i]['sub_test_suite_list'] = [...new Set(component.testProfileList[i].test_suits.map((item:any) => item.sub_test_suite))];
      }
      else{
        component.testProfileList[i]['test_suite_list'] = '';
        component.testProfileList[i]['sub_test_suite_list'] = '';
      }
    }
    expect(component.testProfileList).toEqual(Response.results);
    expect(component.totalRecords).toEqual(10);
    expect(component.loading).toBe(false);
  }));
  it('should call loadProfileList and set loading value', fakeAsync(() => {
    const Response = {
      total_rows: 10,
      results: [{
        fixture_name:'taf seattle lab 1.7 fixture1',
        profile_name: 'test1', 
        test_suits:[]
      }],
    };
    spyOn(stafListingService, 'getProfileList').and.returnValue(of(Response));
    component.loadProfileList({first: 0, rows: 5, sortField: "user", sortOrder: 1});
    tick(2000);
    for(let i=0;i<component.testProfileList.length;i++){
      if(component.testProfileList[i].test_suits.length){
        component.testProfileList[i]['test_suite_list'] = [...new Set(component.testProfileList[i].test_suits.map((item:any) => item.test_suite))];
        component.testProfileList[i]['sub_test_suite_list'] = [...new Set(component.testProfileList[i].test_suits.map((item:any) => item.sub_test_suite))];
      }
      else{
        component.testProfileList[i]['test_suite_list'] = '';
        component.testProfileList[i]['sub_test_suite_list'] = '';
      }
    }
    expect(component.testProfileList).toEqual(Response.results);
    expect(component.totalRecords).toEqual(10);
    expect(component.loading).toBe(false);
  }));

  it('should call loadProfileList and handle error', fakeAsync(() => {
    component.testProfileList = [];
    spyOn(stafListingService, 'getProfileList').and.returnValue(
      throwError(() => new Error('Error'))
    );
    component.loadProfileList({first: 0, rows: 5, sortField: "user", sortOrder: 1});
    tick(1000);
    expect(component.testProfileList).toEqual([]);
    expect(component.totalRecords).toEqual(0);
    expect(component.loading).toBe(false);
  }));
  it('should call deleteProfile', fakeAsync((profile_name = 'Profile 1') => {
    const Response = {'message': 'Deleted'};
    const mockConfirm: any = spyOn(ConfirmationService.prototype, 'confirm').and.callFake(
      (c: any) => {
        return c.accept();
      }
    );
    spyOn(stafListingService, 'deleteProfile').and.returnValue(of(Response));
    component.deleteProfile(profile_name);
    tick(3000);
  }));
  it('should call deleteProfile', fakeAsync((profile_name = 'Profile 1') => {
    component.deleteProfile(profile_name);
    component.loadProfileList({first: 0, rows: 5});
    tick(3000);
  }));

  it('should call deleteProfile and handle error', fakeAsync((profile_name = 'Profile 1') => {
    const mockConfirm: any = spyOn(ConfirmationService.prototype, 'confirm').and.callFake(
      (c: any) => {
        return c.accept();
      }
    );
    spyOn(stafListingService, 'deleteProfile').and.returnValue(
      throwError(() => new Error('Error'))
    );
    component.deleteProfile(profile_name);
    tick(3000);
  }));
  it('should call runProfile on button click', (profile_name = 'Profile 1') => {
    const navigateSpy = spyOn(router, 'navigate');
    component.runProfile(profile_name);
    expect(navigateSpy).toHaveBeenCalledWith(['staf/test_profile', profile_name]);
  });
});
