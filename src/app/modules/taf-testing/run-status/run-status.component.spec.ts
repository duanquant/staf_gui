import {HttpClientTestingModule} from '@angular/common/http/testing';
import {CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import {ComponentFixture, fakeAsync, flush, TestBed, tick} from '@angular/core/testing';
import {Router} from '@angular/router';
import {RouterTestingModule} from '@angular/router/testing';
import {of, throwError} from 'rxjs';
import {RunStatusService} from 'src/app/core/services/run-status.service';
import {TestListComponent} from '../test-list/test-list.component';
import {RunStatusComponent} from './run-status.component';

describe('RunStatusComponent', () => {
  let component: RunStatusComponent;
  let fixture: ComponentFixture<RunStatusComponent>;
  let runStatusService: RunStatusService;
  let router: Router;
  const routes = [
    {
      path: 'staf',
      component: TestListComponent,
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RunStatusComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      imports: [HttpClientTestingModule, RouterTestingModule.withRoutes(routes)],
      providers: [RunStatusService],
    }).compileComponents();
    runStatusService = TestBed.inject(RunStatusService);
    router = TestBed.get(Router);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RunStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call getRunStatus and set status value', fakeAsync(() => {
    const run_name = '2.ber_r700_fcc';
    const Response = {test_id: 1, test_run_status: ['PENDING']};

    spyOn(runStatusService, 'getTestRunLog').and.returnValue(of(Response));
    component.getRunStatus(run_name);
    tick(1000);
    expect(component.runStatus).toEqual(Response.test_run_status[0]);
  }));

  it('should call getRunStatus and set status null', fakeAsync(() => {
    const run_name = '2.ber_r700_fcc';
    const Response = {test_id: 1, test_run_status: ['CANCELLED']};
    spyOn(runStatusService, 'getTestRunLog').and.returnValue(of(Response));
    component.getRunStatus(run_name);
    tick(3000);
    router.navigate(['staf']);
  }));

  it('should call getRunStatus and handle error', fakeAsync(() => {
    const run_name = '2.ber_r700_fcc';
    component.runStatus = '';
    spyOn(component, 'handleError');
    spyOn(runStatusService, 'getTestRunLog').and.returnValue(throwError(() => new Error('Error')));
    component.getRunStatus(run_name);
    // tick(3000);
    // component.handleError();
    expect(component.handleError).toHaveBeenCalled();
  }));

  it('should call testRun and set values', fakeAsync(() => {
    const status = 1;
    component.testRun(status);
    component.runStatus = '' + status;
  }));
});
