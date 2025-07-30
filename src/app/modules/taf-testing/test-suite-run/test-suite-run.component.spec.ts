import { HttpClientTestingModule } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ExecutorService } from 'src/app/core/services/executor.service';
import {of, throwError} from 'rxjs';

import { TestSuiteRunComponent } from './test-suite-run.component';
import { Router } from '@angular/router';
import { TestListComponent } from '../test-list/test-list.component';
import { RouterTestingModule } from '@angular/router/testing';
import { AuthenticationService } from 'src/app/core/services/authentication.service';
import { WebSocketService } from 'src/app/core/services/web-socket.service';

describe('TestSuiteRunComponent', () => {
  let component: TestSuiteRunComponent;
  let fixture: ComponentFixture<TestSuiteRunComponent>;
  let executorService: ExecutorService;
  let webSocketService: WebSocketService;
  let authService: AuthenticationService;
  let router: Router;
  const routes = [
    {
      path: 'staf',
      component: TestListComponent,
    },
  ];
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TestSuiteRunComponent ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      imports: [HttpClientTestingModule, RouterTestingModule.withRoutes(routes)],
      providers: [ExecutorService, AuthenticationService,  ConfirmationService, MessageService],
    })
    .compileComponents();
    authService = TestBed.inject(AuthenticationService);
    webSocketService = TestBed.inject(WebSocketService);
    executorService = TestBed.inject(ExecutorService);
    router = TestBed.get(Router);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TestSuiteRunComponent);
    component = fixture.componentInstance;
    spyOn(authService, 'decodeJwtToken').and.returnValue({identity: 1});
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should call getRunStatus and set status value', fakeAsync(() => {

    const Response = 'completed';
    spyOn(webSocketService, 'startSocket');
    spyOn(webSocketService, 'listen').and.returnValue(of(Response));
    component.getRunStatus();
    tick(3000);
    expect(component.execution_log).toEqual(['completed']);
    expect(component.showReport).toEqual(true);
  }));

  it('should call getTestStatus and set status value', fakeAsync(() => {
    component.showReport = true;
    component.getTestStatus();
    return '';
  }));
  it('should call getRunLogReport and download file', fakeAsync(() => {
    const Response = {
      "test_suite": "TestSuite.BERNominal",
      "created_at": null,
      "id": 34,
      "test_type": "BER.double_interferer",
      "reader": "YukonBasedReaderType.R515_FCC",
      "sub_test_suite": "SubSuite.FCC",
      "region": "Region.FCC",
      "profile_id": 320,
      "report": {
          "test_log_files_s3_url": "/executor/test_files/suit_log_34/log",
          "id": 8,
          "test_suit_id": 34
      }
  };
    spyOn(executorService, 'testSuiteLog').and.returnValue(of(Response));
    component.getRunLogReport();
    tick(1000);
    expect(component.log_url).toEqual(Response.report.test_log_files_s3_url);
    window.open(component.log_url);
  }));

  it('should call getRunLogReport and handle error', fakeAsync(() => {
    component.log_url = '';
    spyOn(component, 'handleError');
    spyOn(executorService, 'testSuiteLog').and.returnValue(throwError(() => new Error('Error')));
    component.getRunLogReport();
    expect(component.handleError).toHaveBeenCalled();
  }));
});
