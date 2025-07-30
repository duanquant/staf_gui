import {DatePipe} from '@angular/common';
import {HttpClientModule} from '@angular/common/http';
import {ComponentFixture, fakeAsync, TestBed, tick} from '@angular/core/testing';
import {RouterTestingModule} from '@angular/router/testing';
import {MessageService} from 'primeng/api';
import {of, throwError} from 'rxjs';
import {AuthenticationService} from 'src/app/core/services/authentication.service';
import {FixtureControlListingService} from 'src/app/core/services/fixture-control-listing.service';

import {FixtureHistoryComponent} from './fixture-history.component';

describe('FixtureHistoryComponent', () => {
  let component: FixtureHistoryComponent;
  let fixture: ComponentFixture<FixtureHistoryComponent>;
  let fixtureControlListingService: FixtureControlListingService;
  let authenticationService: AuthenticationService;
  const datepipe = new DatePipe('en-US');

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientModule, RouterTestingModule],
      providers: [FixtureControlListingService, AuthenticationService, MessageService],
      declarations: [FixtureHistoryComponent],
    }).compileComponents();
    fixtureControlListingService = TestBed.inject(FixtureControlListingService);
    authenticationService = TestBed.inject(AuthenticationService);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FixtureHistoryComponent);
    component = fixture.componentInstance;
    spyOn(authenticationService, 'decodeJwtToken').and.returnValue({identity: 1});
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should call getFixtureAvailabilityStatus and set status value', fakeAsync(() => {
    const Response = {
      'available_until': null,
      'is_available': false,
      'fixture': 'taf seattle lab 1.7 fixture1',
      'available_to': true,
      'user': 'Impinj',
      'use_until': '2022-06-19T07:10:00',
      'next_reservation': false,
      'open_availability_from': null,
      'open_availability_to': null,
    };
    spyOn(fixtureControlListingService, 'getFixtureAvailabilityStatus').and.returnValue(
      of(Response)
    );
    spyOn(component, 'getReservations');
    component.getFixtureAvailabilityStatus();
    tick(1000);
    expect(component.fixture_name).toEqual(Response.fixture);
    expect(component.pageTitle).toEqual(Response.fixture);
    let availabilityStatus = '';
    if (!Response.is_available) {
      availabilityStatus = `In use by ${Response.user} until ${datepipe.transform(
        Response.use_until,
        'yyyy-MM-dd hh:mm a'
      )} </br>`;
      if (Response.next_reservation) {
        availabilityStatus += `Next Reservation : ${Response.next_reservation} </br>`;
      }
      availabilityStatus += `Open Availability : ${datepipe.transform(
        Response.open_availability_from,
        'yyyy-MM-dd hh:mm a'
      )}`;
    } else if (!Response.available_to) {
      availabilityStatus = `Available until ${datepipe.transform(
        Response.available_until,
        'yyyy-MM-dd hh:mm a'
      )}`;
    } else {
      availabilityStatus = `Available`;
      component.getReservations();
    }
    expect(component.availabilityStatus).toEqual(availabilityStatus);
    expect(component.loading).toBe(false);
  }));
  it('should call getFixtureAvailabilityStatus and set status value', fakeAsync(() => {
    const Response = {
      'available_until': null,
      'is_available': true,
      'fixture': 'taf seattle lab 1.7 fixture1',
      'available_to': true,
      'user': 'Impinj',
      'use_until': null,
      'next_reservation': false,
      'open_availability_from': '2022-06-19T07:10:00',
      'open_availability_to': '2022-06-19T07:15:00',
    };
    spyOn(fixtureControlListingService, 'getFixtureAvailabilityStatus').and.returnValue(
      of(Response)
    );
    spyOn(component, 'getReservations');
    component.getFixtureAvailabilityStatus();
    tick(1000);
    expect(component.fixture_name).toEqual(Response.fixture);
    expect(component.pageTitle).toEqual(Response.fixture);
    let availabilityStatus = '';
    if (!Response.is_available) {
      availabilityStatus = `In use by ${Response.user} until ${datepipe.transform(
        Response.use_until,
        'yyyy-MM-dd hh:mm a'
      )} </br>`;
      if (Response.next_reservation) {
        availabilityStatus += `Next Reservation : ${Response.next_reservation} </br>`;
      }
      availabilityStatus += `Open Availability : ${datepipe.transform(
        Response.open_availability_from,
        'yyyy-MM-dd hh:mm a'
      )}`;
    } else if (!Response.available_to) {
      availabilityStatus = `Available until ${datepipe.transform(
        Response.available_until,
        'yyyy-MM-dd hh:mm a'
      )}`;
    } else {
      availabilityStatus = `Available`;
      component.getReservations();
    }
    expect(component.availabilityStatus).toEqual(availabilityStatus);
    expect(component.loading).toBe(false);
  }));
  it('should call getFixtureAvailabilityStatus and set status value', fakeAsync(() => {
    const Response = {
      'available_until': null,
      'is_available': false,
      'fixture': 'taf seattle lab 1.7 fixture1',
      'available_to': true,
      'user': 'Impinj',
      'use_until': '2022-06-19T07:10:00',
      'next_reservation': 'Geethu',
      'open_availability_from': '2022-06-19T07:10:00',
      'open_availability_to': '2022-06-19T07:15:00',
    };
    spyOn(fixtureControlListingService, 'getFixtureAvailabilityStatus').and.returnValue(
      of(Response)
    );
    spyOn(component, 'getReservations');
    component.getFixtureAvailabilityStatus();
    tick(1000);
    expect(component.fixture_name).toEqual(Response.fixture);
    expect(component.pageTitle).toEqual(Response.fixture);
    let availabilityStatus = '';
    if (!Response.is_available) {
      availabilityStatus = `In use by ${Response.user} until ${datepipe.transform(
        Response.use_until,
        'yyyy-MM-dd hh:mm a'
      )} </br>`;
      if (Response.next_reservation) {
        availabilityStatus += `Next Reservation : ${Response.next_reservation} </br>`;
      }
      availabilityStatus += `Open Availability : ${datepipe.transform(
        Response.open_availability_from,
        'yyyy-MM-dd hh:mm a'
      )}`;
    } else if (!Response.available_to) {
      availabilityStatus = `Available until ${datepipe.transform(
        Response.available_until,
        'yyyy-MM-dd hh:mm a'
      )}`;
    } else {
      availabilityStatus = `Available`;
      component.getReservations();
    }
    expect(component.availabilityStatus).toEqual(availabilityStatus);
    expect(component.loading).toBe(false);
  }));
  it('should call getFixtureAvailabilityStatus and set status value', fakeAsync(() => {
    const Response = {
      'available_until': '2022-06-18T07:15:00',
      'is_available': true,
      'fixture': 'taf seattle lab 1.7 fixture1',
      'available_to': false,
      'use_until': null,
      'user': null,
      'next_reservation': null,
      'open_availability_from': null,
      'open_availability_to': null,
    };
    spyOn(fixtureControlListingService, 'getFixtureAvailabilityStatus').and.returnValue(
      of(Response)
    );
    spyOn(component, 'getReservations');
    component.getFixtureAvailabilityStatus();
    tick(1000);
    expect(component.fixture_name).toEqual(Response.fixture);
    expect(component.pageTitle).toEqual(Response.fixture);
    let availabilityStatus = '';
    if (!Response.is_available) {
      availabilityStatus = `In use by ${Response.user} until ${datepipe.transform(
        Response.use_until,
        'yyyy-MM-dd hh:mm a'
      )} </br>`;
      if (Response.next_reservation) {
        availabilityStatus += `Next Reservation : ${Response.next_reservation} </br>`;
      }
      availabilityStatus += `Open Availability : ${datepipe.transform(
        Response.open_availability_from,
        'yyyy-MM-dd hh:mm a'
      )}`;
    } else if (!Response.available_to) {
      availabilityStatus = `Available until ${datepipe.transform(
        Response.available_until,
        'yyyy-MM-dd hh:mm a'
      )}`;
    } else {
      availabilityStatus = `Available`;
      component.getReservations();
    }
    expect(component.availabilityStatus).toEqual(availabilityStatus);
    expect(component.loading).toBe(false);
  }));
  it('should call getFixtureAvailabilityStatus and handle error', fakeAsync(() => {
    component.tokenData = {identity: 1};
    component.fixtureHistoryList = [];
    spyOn(fixtureControlListingService, 'getFixtureAvailabilityStatus').and.returnValue(
      throwError(() => new Error('Error'))
    );
    spyOn(component, 'getReservations');
    component.getFixtureAvailabilityStatus();
    tick(1000);
    expect(component.fixture_name).toEqual('');
    expect(component.pageTitle).toEqual('');
    expect(component.availabilityStatus).toEqual('');
  }));
  it('should call getFixtureHistoryList and set listing value', fakeAsync(() => {
    const Response = {
      'total_rows': 1,
      'results': [
        {
          'start_time': '2022-06-01 19:06:29.626284',
          'end_time': '2022-06-01T19:09:42.057801',
          'user': 'Impinj',
        },
      ],
    };
    spyOn(fixtureControlListingService, 'getFixtureHistoryList').and.returnValue(of(Response));
    component.getFixtureHistoryList({first: 0, rows: 10, sortField: 'start_time', sortOrder: 1});
    tick(1000);
    expect(component.fixtureHistoryList).toEqual(Response.results);
    expect(component.totalRecords).toEqual(Response.total_rows);
    expect(component.loading).toBe(false);
  }));
  it('should call getFixtureHistoryList and handle error', fakeAsync(() => {
    component.fixtureHistoryList = [];
    spyOn(fixtureControlListingService, 'getFixtureHistoryList').and.returnValue(
      throwError(() => new Error('Error'))
    );
    component.getFixtureHistoryList({first: 0, rows: 10});
    tick(1000);
    expect(component.fixtureHistoryList).toEqual([]);
  }));
  it('should call viewCalendar on button click', () => {
    component.viewCalendar();
    expect(component.showCalendar).toBe(true);
  });
  it('should call getUserName and set listing value', fakeAsync(() => {
    const id = 1;
    const Response = {
      'created_at': null,
      'additional_info': null,
      'id': 1,
      'password': '$2b$12$qqf2KUUrRy37kgmL2ISnoOcAb6lIC6AOlHwNVBI3Gn3kk.QpK1qaO',
      'email': 'fwef@kjkf.com',
      'username': 'Impinj',
    };
    spyOn(authenticationService, 'getUserDetails').and.returnValue(of(Response));
    component.getUserName(id);
    tick(1000);
    expect(component.user_name).toEqual(Response.username);
  }));
  it('should call getUserName and handle error', fakeAsync(() => {
    const id = 1;
    component.fixtureHistoryList = [];
    spyOn(authenticationService, 'getUserDetails').and.returnValue(
      throwError(() => new Error('Error'))
    );
    component.getUserName(id);
    tick(1000);
    expect(component.user_name).toEqual('');
  }));

  it('should call getReservations and set listing value', fakeAsync(() => {
    const events: any[] = [];
    const Response1 = {
      'total_rows': 1,
      'results': [
        {
          'reserved_from': new Date('2022-06-17T06:15:00'),
          'created_at': null,
          'id': 43,
          'reservation_type': false,
          'reserved_to': new Date('2022-06-17T06:20:00'),
          'fixture': 'taf_seattle_lab-1.7-fixture1',
          'user_id': 1,
          'user_name': 'Impinj',
        },
      ],
    };
    const Response2 = {
      'total_rows': 2,
      'results': [
        {
          'reserved_from': new Date('2022-06-19T07:10:00'),
          'created_at': null,
          'id': 53,
          'reservation_type': false,
          'reserved_to': new Date('2022-06-19T07:15:00'),
          'fixture': 'taf_seattle_lab-1.7-fixture1',
          'user_id': 2,
          'user_name': 'Geethu',
        },
        {
          'reserved_from': new Date('2022-06-18T07:10:00'),
          'created_at': null,
          'id': 54,
          'reservation_type': false,
          'reserved_to': new Date('2022-06-18T07:15:00'),
          'fixture': 'taf_seattle_lab-1.7-fixture1',
          'user_id': 2,
          'user_name': 'Geethu',
        },
      ],
    };

    spyOn(fixtureControlListingService, 'getMyReservationList').and.returnValue(of(Response1));
    Response1.results.forEach((x: any) => {
      events.push({
        id: x.id,
        title: x.user_name,
        start: new Date(x.reserved_from),
        end: new Date(x.reserved_to),
        startEditable:
          !x.reservation_type && (new Date() < new Date(x.reserved_from) ? true : false),
        backgroundColor: x.reservation_type ? '#D1D0CE' : 'Turquoise',
        borderColor: x.reservation_type ? '#D1D0CE' : '',
        textColor: x.reservation_type ? '#3A3B3C' : 'black',
        extendedProps: {
          reservation_type: x.reservation_type,
          description: x.test_run_name,
        },
        editable: !x.reservation_type,
      });
    });
    spyOn(fixtureControlListingService, 'getOtherReservationList').and.returnValue(of(Response2));
    Response2.results.forEach((x: any) => {
      events.push({
        id: x.id,
        title: x.user_name,
        start: x.reserved_from,
        end: x.reserved_to,
        editable: false,
        backgroundColor: x.reservation_type ? '#D1D0CE' : 'Orchid',
        borderColor: x.reservation_type ? '#D1D0CE' : '',
        textColor: x.reservation_type ? '#3A3B3C' : 'black',
        extendedProps: {
          reservation_type: x.reservation_type,
          description: x.test_run_name,
        },
      });
    });
    component.getReservations();
    tick(1000);
    expect(component.events).toEqual(events);
    expect(component.loadMyEvents).toEqual(true);
    expect(component.loadOtherEvents).toEqual(true);
  }));
});
