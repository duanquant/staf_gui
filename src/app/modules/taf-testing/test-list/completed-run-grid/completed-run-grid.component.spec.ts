import {HttpClientTestingModule} from '@angular/common/http/testing';
import {CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import {ComponentFixture, fakeAsync, TestBed, tick} from '@angular/core/testing';
import {of, throwError} from 'rxjs';
import {StafListingService} from 'src/app/core/services/staf-listing.service';

import {CompletedRunGridComponent} from './completed-run-grid.component';

describe('CompletedRunGridComponent', () => {
  let component: CompletedRunGridComponent;
  let fixture: ComponentFixture<CompletedRunGridComponent>;
  let stafListingService: StafListingService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CompletedRunGridComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      imports: [HttpClientTestingModule],
      providers: [StafListingService],
    }).compileComponents();
    stafListingService = TestBed.inject(StafListingService);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CompletedRunGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call ngOnInit and set loading value', () => {
    component.ngOnInit();
    expect(component.loading).toBe(true);
  });

  it('should call loadCompletedRun and set loading value', fakeAsync(() => {
    const Response = {
      total_rows: 10,
      results: [{test_run_name: 'test1'}],
    };
    spyOn(stafListingService, 'getCompletedList').and.returnValue(of(Response));
    component.loadCompletedRun({first: 0, rows: 5, sortField: "user", sortOrder: 1});
    tick(2000);
    expect(component.completedRunList).toEqual([{test_run_name: 'test1'}]);
    expect(component.completeTotalRecords).toEqual(10);
    expect(component.loading).toBe(false);
  }));

  it('should call getCompletedList and handle error', fakeAsync(() => {
    component.completedRunList = [];
    spyOn(stafListingService, 'getCompletedList').and.returnValue(
      throwError(() => new Error('Error'))
    );
    component.loadCompletedRun({first: 0, rows: 5, sortField: "user", sortOrder: 1});
    tick(1000);
    expect(component.completedRunList).toEqual([]);
  }));

  it('should call loadFailedStoppedRun and set loading value', fakeAsync(() => {
    const Response = {
      total_rows: 10,
      results: [{test_run_name: 'test1'}],
    };
    spyOn(stafListingService, 'getFailedStoppedList').and.returnValue(of(Response));
    component.loadFailedStoppedRun({first: 0, rows: 5, sortField: "user", sortOrder: 1});
    tick(2000);
    expect(component.failedStoppedRunList).toEqual([{test_run_name: 'test1'}]);
    expect(component.totalRecords).toEqual(10);
    expect(component.loading).toBe(false);
  }));

  it('should call getFailedStoppedList and handle error', fakeAsync(() => {
    component.failedStoppedRunList = [];
    spyOn(stafListingService, 'getFailedStoppedList').and.returnValue(
      throwError(() => new Error('Error'))
    );
    component.loadFailedStoppedRun({first: 0, rows: 5, sortField: "user", sortOrder: 1});
    tick(1000);
    expect(component.failedStoppedRunList).toEqual([]);
  }));
});