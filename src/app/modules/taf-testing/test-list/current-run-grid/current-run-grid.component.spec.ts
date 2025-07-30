import {CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import {ComponentFixture, fakeAsync, TestBed, tick} from '@angular/core/testing';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {CurrentRunGridComponent} from './current-run-grid.component';
import {StafListingService} from 'src/app/core/services/staf-listing.service';
import {of, throwError} from 'rxjs';

describe('CurrentRunGridComponent', () => {
  let component: CurrentRunGridComponent;
  let fixture: ComponentFixture<CurrentRunGridComponent>;
  let stafListingService: StafListingService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CurrentRunGridComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      imports: [HttpClientTestingModule],
      providers: [StafListingService],
    }).compileComponents();
    stafListingService = TestBed.inject(StafListingService);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CurrentRunGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call getCurrentList and set listing value', fakeAsync(() => {
    const Response = {
      total_rows: 1,
      results: [{test_run_name: 'test1'}],
    };
    spyOn(stafListingService, 'getCurrentList').and.returnValue(of(Response));
    component.getCurrentList();
    tick(1000);
    expect(component.currentRunList).toEqual([{test_run_name: 'test1'}]);
  }));

  it('should call getCurrentList and handle error', fakeAsync(() => {
    component.currentRunList = [];
    spyOn(stafListingService, 'getCurrentList').and.returnValue(
      throwError(() => new Error('Error'))
    );
    component.getCurrentList();
    tick(1000);
    expect(component.currentRunList).toEqual([]);
  }));
});
