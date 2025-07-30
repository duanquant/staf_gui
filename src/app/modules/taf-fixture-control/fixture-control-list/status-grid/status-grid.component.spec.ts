import {HttpClientTestingModule} from '@angular/common/http/testing';
import {CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import {ComponentFixture, fakeAsync, TestBed, tick} from '@angular/core/testing';
import {of, throwError} from 'rxjs';
import {FixtureControlListingService} from 'src/app/core/services/fixture-control-listing.service';

import {StatusGridComponent} from './status-grid.component';

describe('StatusGridComponent', () => {
  let component: StatusGridComponent;
  let fixture: ComponentFixture<StatusGridComponent>;
  let fixtureControlListingService: FixtureControlListingService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StatusGridComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      imports: [HttpClientTestingModule],
      providers: [FixtureControlListingService],
    }).compileComponents();
    fixtureControlListingService = TestBed.inject(FixtureControlListingService);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(StatusGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call getFixtureAvailabilityList and set listing value', fakeAsync(() => {
    const Response = [
      {
        'is_available': true,
        'fixture_id': 'taf_seattle_lab-1.7-fixture1',
        'label': 'taf seattle lab 1.7 fixture1',
      },
    ];
    spyOn(fixtureControlListingService, 'getFixtureAvailabilityList').and.returnValue(of(Response));
    component.getFixtureAvailabilityList();
    tick(1000);
    expect(component.fixtureList).toEqual([
      {
        'is_available': true,
        'fixture_id': 'taf_seattle_lab-1.7-fixture1',
        'label': 'taf seattle lab 1.7 fixture1',
      },
    ]);
  }));

  it('should call getFixtureAvailabilityList and handle error', fakeAsync(() => {
    component.fixtureList = [];
    spyOn(fixtureControlListingService, 'getFixtureAvailabilityList').and.returnValue(
      throwError(() => new Error('Error'))
    );
    component.getFixtureAvailabilityList();
    tick(1000);
    expect(component.fixtureList).toEqual([]);
  }));
});