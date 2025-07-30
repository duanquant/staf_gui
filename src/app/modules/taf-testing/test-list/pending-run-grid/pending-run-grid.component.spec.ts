import {CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import {ComponentFixture, fakeAsync, TestBed, tick} from '@angular/core/testing';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {PendingRunGridComponent} from './pending-run-grid.component';
import {of, throwError} from 'rxjs';
import {StafListingService} from 'src/app/core/services/staf-listing.service';

describe('PendingRunGridComponent', () => {
  let component: PendingRunGridComponent;
  let fixture: ComponentFixture<PendingRunGridComponent>;
  let stafListingService: StafListingService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PendingRunGridComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      imports: [HttpClientTestingModule],
      providers: [StafListingService],
    }).compileComponents();
    stafListingService = TestBed.inject(StafListingService);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingRunGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call loadCompletedRun and set loading value', fakeAsync(() => {
    const Response = {
      total_rows: 10,
      results: [{test_run_name: 'test1'}],
    };
    spyOn(stafListingService, 'getPendingList').and.returnValue(of(Response));
    component.loadPendingRun({first: 0, rows: 5});
    tick(2100);
    expect(component.pendingRunList).toEqual([{test_run_name: 'test1'}]);
    expect(component.totalRecords).toEqual(10);
    expect(component.loading).toBe(false);
  }));

  it('should call loadCompletedRun and handle error', fakeAsync(() => {
    component.pendingRunList = [];
    spyOn(stafListingService, 'getPendingList').and.returnValue(
      throwError(() => new Error('Error'))
    );
    component.loadPendingRun({first: 0, rows: 5});
    tick(1000);
    expect(component.pendingRunList).toEqual([]);
  }));
});
