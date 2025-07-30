import {DatePipe} from '@angular/common';
import {HttpClientTestingModule} from '@angular/common/http/testing';
import {ComponentFixture, fakeAsync, TestBed, tick} from '@angular/core/testing';
import {ConfirmationService} from 'primeng/api';
import {of, throwError} from 'rxjs';
import {AuthenticationService} from 'src/app/core/services/authentication.service';
import {FixtureControlListingService} from 'src/app/core/services/fixture-control-listing.service';

import {AllFixturesGridComponent} from './all-fixtures-grid.component';

describe('AllFixturesGridComponent', () => {
  let component: AllFixturesGridComponent;
  let fixture: ComponentFixture<AllFixturesGridComponent>;
  let fixtureControlListingService: FixtureControlListingService;
  let datepipe: DatePipe;
  let authenticationService: AuthenticationService;
  // const timezoneOffset = new Date().getTime() - new Date(new Date().toLocaleString('en-US', {timeZone: "US/Pacific"})).getTime();

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AllFixturesGridComponent],
      imports: [HttpClientTestingModule],
      providers: [FixtureControlListingService, DatePipe, AuthenticationService],
    }).compileComponents();
    fixtureControlListingService = TestBed.inject(FixtureControlListingService);
    datepipe = TestBed.inject(DatePipe);
    authenticationService = TestBed.inject(AuthenticationService);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AllFixturesGridComponent);
    component = fixture.componentInstance;

    spyOn(authenticationService, 'decodeJwtToken').and.returnValue({identity: 1});
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call getMyReservationList and set listing value', fakeAsync(() => {
    const Response = {
      total_rows: 10,
      results: [
        {
          'reserved_from': '2022-05-24T19:36:29.251698',
          'id': 1,
          'created_at': '2022-05-24T19:36:29.253350',
          'fixture': 'taf_seattle_lab-1.7-fixture1',
          'user_id': 1,
          'reserved_to': '2022-05-24T20:39:29.251714',
          'reservation_type': true,
          'user_name': 'Impinj',
        },
      ],
    };
    spyOn(fixtureControlListingService, 'getMyReservationList').and.returnValue(of(Response));
    component.getMyReservationList({first: 0, rows: 5});
    tick(1000);
    // Response.results[0].reserved_from = new Date(new Date(Response.results[0].reserved_from).getTime()+timezoneOffset).toString();
    // Response.results[0].reserved_to = new Date(new Date(Response.results[0].reserved_to).getTime()+timezoneOffset).toString();

    const testAct = component.checkActiveReservation(
      Response.results[0].reserved_from,
      Response.results[0].reserved_to
    );
    expect(component.reservationList).toEqual([
      {
        'reserved_from': Response.results[0].reserved_from,
        'id': Response.results[0].id,
        'created_at': Response.results[0].created_at,
        'fixture': Response.results[0].fixture,
        'user_id': Response.results[0].user_id,
        'reserved_to': Response.results[0].reserved_to,
        'reservation_type': Response.results[0].reservation_type,
        'user_name': Response.results[0].user_name,
        'testActive': testAct,
      },
    ]);
    expect(component.myTotalRecords).toEqual(10);
    expect(component.loading).toBe(false);
  }));

  it('should call getMyReservationList and handle error', fakeAsync(() => {
    component.reservationList = [];
    spyOn(fixtureControlListingService, 'getMyReservationList').and.returnValue(
      throwError(() => new Error('Error'))
    );
    component.getMyReservationList({first: 0, rows: 5});
    tick(1000);
    expect(component.reservationList).toEqual([]);
    expect(component.myTotalRecords).toEqual(0);
    expect(component.loading).toBe(false);
  }));
  it('should call getOtherReservationList and set listing value', fakeAsync(() => {
    const Response = {
      'total_rows': 2,
      'results': [
        {
          'reservation_type': false,
          'fixture': 'taf_seattle_lab-1.7-fixture1',
          'reserved_to': '2022-08-23T14:54:16.049594',
          'created_at': '2022-08-23T14:54:16.049594',
          'user_id': 2,
          'id': 9,
          'reserved_from': '2022-08-23T14:54:16.049594',
          'user_name': 'Geethu',
        },
        {
          'reservation_type': true,
          'fixture': 'taf_seattle_lab-1.7-fixture1',
          'reserved_to': '2022-08-22T14:54:16.049594',
          'created_at': '2022-08-22T14:54:16.049594',
          'user_id': 2,
          'id': 10,
          'reserved_from': '2022-08-22T14:54:16.049594',
          'user_name': 'Geethu',
        },
      ],
    };
    spyOn(fixtureControlListingService, 'getOtherReservationList').and.returnValue(of(Response));
    component.getOtherReservationList({first: 0, rows: 10});
    tick(1000);
    // Response.results[0].reserved_from = new Date(new Date(Response.results[0].reserved_from).getTime()+timezoneOffset).toString();
    // Response.results[0].reserved_to = new Date(new Date(Response.results[0].reserved_to).getTime()+timezoneOffset).toString();
    // Response.results[1].reserved_from = new Date(new Date(Response.results[1].reserved_from).getTime()+timezoneOffset).toString();
    // Response.results[1].reserved_to = new Date(new Date(Response.results[1].reserved_to).getTime()+timezoneOffset).toString();
    Response.results[0].reserved_from = new Date(Response.results[0].reserved_from).toString();
    Response.results[0].reserved_to = new Date(Response.results[0].reserved_to).toString();
    Response.results[1].reserved_from = new Date(Response.results[1].reserved_from).toString();
    Response.results[1].reserved_to = new Date(Response.results[1].reserved_to).toString();
    expect(component.otherReservationList).toEqual(Response.results);
    expect(component.otherTotalRecords).toEqual(2);
    expect(component.loading).toBe(false);
  }));
  it('should call getOtherReservationList and handle error', fakeAsync(() => {
    component.otherReservationList = [];
    spyOn(fixtureControlListingService, 'getOtherReservationList').and.returnValue(
      throwError(() => new Error('Error'))
    );
    component.getOtherReservationList({first: 0, rows: 10});
    tick(1000);
    expect(component.otherReservationList).toEqual([]);
    expect(component.otherTotalRecords).toEqual(0);
    expect(component.loading).toBe(false);
  }));
  it('should call releaseReservation and update the status', fakeAsync((
    id = 1,
    reserved_from = new Date('2022-09-19T20:30:29.251714'),
    reserved_to = new Date('2022-09-19T20:39:29.251714'),
    reserve_to = new Date(new Date().getTime() + 2 * 60 * 60 * 1000)
  ) => {
    const Response = {
      'data': {
        'reservation_type': true,
        'fixture': 'taf_seattle_lab-1.7-fixture1',
        'reserved_to': '2022-07-18T20:39:29.251714',
        'created_at': '2022-07-18T17:39:41.007749',
        'user_id': 1,
        'id': 4,
        'reserved_from': '2022-07-18T21:21:29.251714',
      },
    };
    const mockConfirm: any = spyOn(ConfirmationService.prototype, 'confirm').and.callFake(
      (c: any) => {
        return c.accept();
      }
    );
    // const newDate = datepipe.transform(new Date(new Date().toLocaleString('en-US', {timeZone: "US/Pacific"})), 'yyyy-MM-dd HH:mm:ss');
    const newDate = datepipe.transform(new Date(), 'yyyy-MM-dd HH:mm:ss');

    spyOn(fixtureControlListingService, 'releaseReservation').and.returnValue(of(Response));
    component.releaseReservation(id, reserved_from, reserved_to);
    component.releaseReservation(id, reserved_from, reserve_to);
    tick(3000);
  }));

  it('should call releaseReservation and update the status', fakeAsync((
    id = 1,
    reserved_from = new Date('2022-05-18T20:30:29.251714'),
    reserved_to = new Date('2022-05-18T20:39:29.251714')
  ) => {
    component.releaseReservation(id, reserved_from, reserved_to);
    component.getMyReservationList({first: 0, rows: 5});
    tick(3000);
  }));
  it('should call releaseReservation and handle error', fakeAsync((
    id = 1,
    reserved_from = new Date('2022-08-27T20:30:29.251714'),
    reserved_to = new Date('2022-08-27T20:39:29.251714'),
    reserve_to = new Date(new Date().getTime() + 2 * 60 * 60 * 1000)
  ) => {
    const mockConfirm: any = spyOn(ConfirmationService.prototype, 'confirm').and.callFake(
      (c: any) => {
        return c.accept();
      }
    );
    spyOn(fixtureControlListingService, 'releaseReservation').and.returnValue(
      throwError(() => new Error('Error'))
    );
    component.releaseReservation(id, reserved_from, reserved_to);
    component.releaseReservation(id, reserved_from, reserve_to);
    tick(3000);
  }));

  it('should call checkActiveReservation', fakeAsync((
    from = '2022-05-24T19:36:29.251698',
    to = '2022-05-24T20:39:29.251714'
  ) => {
    const today = new Date().getTime();
    const fromDate = new Date(from).getTime();
    const toDate = new Date(to).getTime();
    const result =
      (+fromDate < +today && +today < +toDate) || +today == +fromDate || +today == +toDate;
    component.checkActiveReservation(from, to);
    return result;
  }));
  it('should call deleteReservation', fakeAsync((
    id = 1,
    reserved_from = new Date('2022-08-23T14:54:16.049594')
  ) => {
    const Response = {'message': 'Deleted'};
    const mockConfirm: any = spyOn(ConfirmationService.prototype, 'confirm').and.callFake(
      (c: any) => {
        return c.accept();
      }
    );
    spyOn(fixtureControlListingService, 'deleteReservation').and.returnValue(of(Response));
    component.deleteReservation(id, reserved_from);
    tick(3000);
  }));
  it('should call deleteReservation', fakeAsync((
    id = 1,
    reserved_from = new Date('2022-05-23T14:54:16.049594'),
    reserve_from = new Date(new Date().getTime() + 2 * 60 * 60 * 1000)
  ) => {
    component.deleteReservation(id, reserved_from);
    component.deleteReservation(id, reserve_from);
    component.getMyReservationList({first: 0, rows: 5});
    tick(3000);
  }));

  it('should call deleteReservation and handle error', fakeAsync((
    id = 1,
    reserved_from = new Date('2022-08-23T14:54:16.049594'),
    reserve_from = new Date(new Date().getTime() + 2 * 60 * 60 * 1000)
  ) => {
    const mockConfirm: any = spyOn(ConfirmationService.prototype, 'confirm').and.callFake(
      (c: any) => {
        return c.accept();
      }
    );
    spyOn(fixtureControlListingService, 'deleteReservation').and.returnValue(
      throwError(() => new Error('Error'))
    );
    component.deleteReservation(id, reserved_from);
    component.deleteReservation(id, reserve_from);
    component.getMyReservationList({first: 0, rows: 5});
    tick(3000);
  }));
});
