import {DatePipe} from '@angular/common';
import {HttpClientModule} from '@angular/common/http';
import {ComponentFixture, fakeAsync, flush, TestBed, tick} from '@angular/core/testing';
import {DateSelectArg, EventApi, FullCalendarComponent, ViewApi} from '@fullcalendar/angular';
import {ConfirmationService} from 'primeng/api';
import {of, throwError} from 'rxjs';
import {FixtureControlListingService} from 'src/app/core/services/fixture-control-listing.service';
import {ReservationService} from 'src/app/core/services/reservation.service';

import {ReservationCalendarComponent} from './reservation-calendar.component';

describe('ReservationCalendarComponent', () => {
  let component: ReservationCalendarComponent;
  let fixture: ComponentFixture<ReservationCalendarComponent>;
  let reservationService: ReservationService;
  let fixtureControlListingService: FixtureControlListingService;
  const datePipe = new DatePipe('en-US');

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientModule],
      providers: [ReservationService, FixtureControlListingService],
      declarations: [ReservationCalendarComponent],
    }).compileComponents();
    reservationService = TestBed.inject(ReservationService);
    fixtureControlListingService = TestBed.inject(FixtureControlListingService);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReservationCalendarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should call onPreClick and fetch data according to that', () => {
    // let calendarComponent!: FullCalendarComponent;
    // calendarComponent.getApi();
    component.onPreClick();
  });
  xit('should call onNextClick and fetch data according to that', () => {
    component.onNextClick();
  });
  xit('should call onTodayClick and fetch data according to that', () => {
    component.onTodayClick();
  });
  xit('should call onClick and fetch data according to that', () => {
    component.onClick();
  });
  xit('should call getMyEvents and set listing my reservations', fakeAsync(() => {
    const events: any[] = [];
    const Response = {
      'total_rows': 4,
      'results': [
        {
          'reserved_from': '2022-09-05T06:55:00',
          'id': 5,
          'fixture': 'taf_seattle_lab-1.7-fixture1',
          'user_id': 1,
          'created_at': null,
          'reservation_type': false,
          'reserved_to': '2022-09-05T07:00:00',
          'user_name': 'Impinj',
          'test_run_name': null,
        },
        {
          'reserved_from': '2022-09-06T06:25:00',
          'id': 6,
          'fixture': 'taf_seattle_lab-1.7-fixture1',
          'user_id': 1,
          'created_at': null,
          'reservation_type': false,
          'reserved_to': '2022-09-06T06:30:00',
          'user_name': 'Impinj',
          'test_run_name': null,
        },
        {
          'reserved_from': '2022-09-07T01:10:00',
          'id': 8,
          'fixture': 'taf_seattle_lab-1.7-fixture1',
          'user_id': 1,
          'created_at': null,
          'reservation_type': false,
          'reserved_to': '2022-09-08T00:30:00',
          'user_name': 'Impinj',
          'test_run_name': null,
        },
        {
          'reserved_from': '2022-09-08T06:55:00',
          'id': 7,
          'fixture': 'taf_seattle_lab-1.7-fixture1',
          'user_id': 1,
          'created_at': null,
          'reservation_type': false,
          'reserved_to': '2022-09-08T07:00:00',
          'user_name': 'Impinj',
          'test_run_name': null,
        },
      ],
    };
    spyOn(fixtureControlListingService, 'getMyReservationList').and.returnValue(of(Response));
    tick(1000);
    component.getMyEvents('2022-09-03 23:59:59', '2022-09-10 23:59:59');
    flush();
  }));
  xit('should call getOtherEvents and set listing other reservations', fakeAsync(() => {
    const events: any[] = [];
    const Response = {
      'total_rows': 2,
      'results': [
        {
          'reserved_from': '2022-09-04T07:10:00',
          'created_at': null,
          'id': 53,
          'reservation_type': false,
          'reserved_to': '2022-09-04T07:15:00',
          'fixture': 'taf_seattle_lab-1.7-fixture1',
          'user_id': 2,
          'user_name': 'Geethu',
        },
        {
          'reserved_from': '2022-09-04T07:10:00',
          'created_at': null,
          'id': 54,
          'reservation_type': false,
          'reserved_to': '2022-09-04T07:15:00',
          'fixture': 'taf_seattle_lab-1.7-fixture1',
          'user_id': 2,
          'user_name': 'Geethu',
        },
      ],
    };
    spyOn(fixtureControlListingService, 'getOtherReservationList').and.returnValue(of(Response));
    tick(1000);
    component.getOtherEvents('2022-09-03 23:59:59', '2022-09-10 23:59:59');
    flush();
  }));
  it('should call handleEventClick and set listing value', fakeAsync((
    handleEventInfo = {
      event: {
        'start': new Date('2022-08-24T06:30:00+05:30'),
        'end': new Date('2022-08-24T06:35:00+05:30'),
        'extendedProps': {'reservation_type': true, 'description': 'Run Name'},
      },
    }
  ) => {
    tick(1000);
    component.handleEventClick(handleEventInfo);
  }));
  it('should call handleEventDrop and set listing value', fakeAsync((
    eventDropInfo = {
      oldEvent: {'endStr': new Date('2022-06-24T06:30:00+05:30')},
      event: {
        'start': new Date('2022-08-24T06:30:00+05:30'),
        'end': new Date('2022-08-24T06:35:00+05:30'),
      },
      revert: function () {
        console.log('drop');
      },
    },
    eventDrop = {
      oldEvent: {'endStr': new Date(new Date().getTime() + 2 * 60 * 60 * 1000)},
      event: {
        'start': new Date(new Date().getTime() + 2 * 60 * 60 * 1000),
        'end': new Date('2022-08-24T06:35:00+05:30'),
      },
      revert: function () {
        console.log('drop');
      },
    }
  ) => {
    eventDropInfo.revert();
    tick(1000);
    component.handleEventDrop(eventDropInfo);
    component.handleEventDrop(eventDrop);
  }));
  it('should call handleEventDrop and set listing value', fakeAsync((
    eventDropInfo = {
      oldEvent: {'endStr': new Date('2022-08-24T06:30:00+05:30')},
      event: {
        'start': new Date('2022-06-24T06:30:00+05:30'),
        'end': new Date('2022-06-24T06:35:00+05:30'),
      },
      revert: function () {
        console.log('drop');
      },
    },
    eventDrop = {
      oldEvent: {'endStr': new Date(new Date().getTime() + 2 * 60 * 60 * 1000)},
      event: {
        'start': new Date(new Date().getTime() + 2 * 60 * 60 * 1000),
        'end': new Date('2022-08-24T06:35:00+05:30'),
      },
      revert: function () {
        console.log('drop');
      },
    }
  ) => {
    eventDropInfo.revert();
    tick(1000);
    component.handleEventDrop(eventDropInfo);
    component.handleEventDrop(eventDrop);
  }));

  it('should call handleEventDrop and set listing value', fakeAsync((
    eventDropInfo = {
      oldEvent: {'endStr': new Date('2022-08-24T06:30:00+05:30')},
      event: {
        'start': new Date('2022-08-24T06:30:00+05:30'),
        'end': new Date('2022-08-24T06:35:00+05:30'),
      },
      revert: function () {
        console.log('drop');
      },
    }
  ) => {
    const mockConfirm: any = spyOn(ConfirmationService.prototype, 'confirm').and.callFake(
      (c: any) => {
        return c.accept();
      }
    );
    const Response = {
      'data': {
        'reserved_from': '2022-08-20T06:25:00',
        'created_at': null,
        'id': 64,
        'reservation_type': false,
        'reserved_to': '2022-08-20T06:35:00',
        'fixture': 'taf_seattle_lab-1.7-fixture1',
        'user_id': 1,
      },
    };
    spyOn(reservationService, 'updateEvent').and.returnValue(of(Response));
    tick(1000);
    component.handleEventDrop(eventDropInfo);
  }));
  it('should call handleEventDrop and set listing value', fakeAsync((
    eventDropInfo = {
      oldEvent: {'endStr': new Date('2022-08-24T06:30:00+05:30')},
      event: {
        'start': new Date('2022-08-24T06:30:00+05:30'),
        'end': new Date('2022-08-24T06:35:00+05:30'),
      },
      revert: function () {
        console.log('drop');
      },
    }
  ) => {
    const mockConfirm: any = spyOn(ConfirmationService.prototype, 'confirm').and.callFake(
      (c: any) => {
        return c.reject();
      }
    );
    spyOn(reservationService, 'updateEvent').and.returnValue(of(Response));
    tick(1000);
    component.handleEventDrop(eventDropInfo);
  }));
  it('should call handleEventDrop and handle error', fakeAsync((
    eventDropInfo = {
      oldEvent: {'endStr': new Date('2022-08-24T06:30:00+05:30')},
      event: {
        'start': new Date('2022-08-24T06:30:00+05:30'),
        'end': new Date('2022-08-24T06:35:00+05:30'),
      },
      revert: function () {
        console.log('drop');
      },
    },
    eventDrop = {
      oldEvent: {'endStr': new Date(new Date().getTime() + 2 * 60 * 60 * 1000)},
      event: {
        'start': new Date(new Date().getTime() + 2 * 60 * 60 * 1000),
        'end': new Date('2022-08-24T06:35:00+05:30'),
      },
      revert: function () {
        console.log('drop');
      },
    }
  ) => {
    const mockConfirm: any = spyOn(ConfirmationService.prototype, 'confirm').and.callFake(
      (c: any) => {
        return c.accept();
      }
    );
    spyOn(reservationService, 'updateEvent').and.returnValue(throwError(() => new Error('Error')));
    tick(1000);
    component.handleEventDrop(eventDropInfo);
    component.handleEventDrop(eventDrop);
  }));
  it('should call handleEventResize and set listing value', fakeAsync((
    eventResizeInfo = {
      oldEvent: {'end': new Date('2022-06-24T06:35:00+05:30')},
      event: {
        'id': 10,
        'start': new Date('2022-06-24T06:30:00+05:30'),
        'end': new Date('2022-08-24T06:35:00+05:30'),
      },
      revert: function () {
        console.log('drop');
      },
    }
  ) => {
    eventResizeInfo.revert();
    tick(1000);
    component.handleEventResize(eventResizeInfo);
  }));
  it('should call handleEventResize and set listing value', fakeAsync((
    eventResizeInfo = {
      oldEvent: {'end': new Date('2022-08-24T06:35:00+05:30')},
      event: {
        'id': 10,
        'start': new Date('2022-06-24T06:30:00+05:30'),
        'end': new Date('2022-08-24T06:35:00+05:30'),
      },
      revert: function () {
        console.log('drop');
      },
    }
  ) => {
    const mockConfirm: any = spyOn(ConfirmationService.prototype, 'confirm').and.callFake(
      (c: any) => {
        return c.accept();
      }
    );
    const Response = {
      'data': {
        'reserved_from': '2022-06-20T06:25:00',
        'created_at': null,
        'id': 64,
        'reservation_type': false,
        'reserved_to': '2022-08-20T06:35:00',
        'fixture': 'taf_seattle_lab-1.7-fixture1',
        'user_id': 1,
      },
    };
    spyOn(reservationService, 'updateEvent').and.returnValue(of(Response));
    tick(1000);
    component.handleEventResize(eventResizeInfo);
  }));
  it('should call handleEventResize and set listing value', fakeAsync((
    eventResizeInfo = {
      oldEvent: {'end': new Date('2022-08-24T06:35:00+05:30')},
      event: {
        'id': 10,
        'start': new Date('2022-06-24T06:30:00+05:30'),
        'end': new Date('2022-08-24T06:35:00+05:30'),
      },
      revert: function () {
        console.log('drop');
      },
    }
  ) => {
    const mockConfirm: any = spyOn(ConfirmationService.prototype, 'confirm').and.callFake(
      (c: any) => {
        return c.reject();
      }
    );
    eventResizeInfo.revert();
    tick(1000);
    component.handleEventResize(eventResizeInfo);
  }));
  it('should call handleEventResize and handle error', fakeAsync((
    eventResizeInfo = {
      oldEvent: {'end': new Date('2022-08-24T06:35:00+05:30')},
      event: {
        'id': 10,
        'start': new Date('2022-06-24T06:30:00+05:30'),
        'end': new Date('2022-08-24T06:35:00+05:30'),
      },
      revert: function () {
        console.log('drop');
      },
    },
    eventResize = {
      oldEvent: {'end': new Date(new Date().getTime() + 2 * 60 * 60 * 1000)},
      event: {
        'id': 10,
        'start': new Date('2022-06-24T06:30:00+05:30'),
        'end': new Date('2022-08-24T06:35:00+05:30'),
      },
      revert: function () {
        console.log('drop');
      },
    }
  ) => {
    const mockConfirm: any = spyOn(ConfirmationService.prototype, 'confirm').and.callFake(
      (c: any) => {
        return c.accept();
      }
    );
    spyOn(reservationService, 'updateEvent').and.returnValue(throwError(() => new Error('Error')));
    tick(100);
    component.handleEventResize(eventResizeInfo);
    component.handleEventResize(eventResize);
  }));
  it('should call handleDateSelect and set listing value', fakeAsync((
    selectInfo: DateSelectArg = {
      'start': new Date('2022-06-14T06:30:00+05:30'),
      'end': new Date('2022-06-14T06:35:00+05:30'),
      'startStr': '2022-06-14T06:30:00+05:30',
      'endStr': '2022-06-14T06:35:00+05:30',
      'allDay': false,
      jsEvent: <MouseEvent>{},
      view: <ViewApi>{
        calendar: {
          unselect: function () {
            console.log('unselect');
          },
        },
      },
    },
    selectIn: DateSelectArg = {
      'start': new Date(new Date().getTime() + 2 * 60 * 60 * 1000),
      'end': new Date('2022-06-14T06:35:00+05:30'),
      'startStr': '2022-06-14T06:30:00+05:30',
      'endStr': '2022-06-14T06:35:00+05:30',
      'allDay': false,
      jsEvent: <MouseEvent>{},
      view: <ViewApi>{
        calendar: {
          unselect: function () {
            console.log('unselect');
          },
        },
      },
    }
  ) => {
    component.availabilityFlag = false;
    selectInfo.view.calendar.unselect();
    tick(100);
    component.handleDateSelect(selectInfo);
    component.handleDateSelect(selectIn);
  }));
  it('should call handleDateSelect and set listing value', fakeAsync((
    selectInfo: DateSelectArg = {
      'start': new Date('2022-06-14T06:30:00+05:30'),
      'end': new Date('2022-06-14T06:35:00+05:30'),
      'startStr': '2022-06-14T06:30:00+05:30',
      'endStr': '2022-06-14T06:35:00+05:30',
      'allDay': false,
      jsEvent: <MouseEvent>{},
      view: <ViewApi>{
        calendar: {
          unselect: function () {
            console.log('unselect');
          },
        },
      },
    }
  ) => {
    component.availabilityFlag = true;
    selectInfo.view.calendar.unselect();
    tick(100);
    component.handleDateSelect(selectInfo);
  }));
  it('should call handleDateSelect and set listing value', fakeAsync((
    selectInfo: DateSelectArg = {
      'start': new Date('2022-08-24T06:00:00+05:30'),
      'end': new Date('2022-08-24T06:35:00+05:30'),
      'startStr': '2022-08-24T06:00:00+05:30',
      'endStr': '2022-08-24T06:35:00+05:30',
      'allDay': false,
      jsEvent: <MouseEvent>{},
      view: <ViewApi>{
        calendar: {
          unselect: function () {
            console.log('unselect');
          },
        },
      },
    },
    selectIn: DateSelectArg = {
      'start': new Date(new Date().getTime() + 2 * 60 * 60 * 1000),
      'end': new Date('2022-06-14T06:35:00+05:30'),
      'startStr': '2022-06-14T06:30:00+05:30',
      'endStr': '2022-06-14T06:35:00+05:30',
      'allDay': false,
      jsEvent: <MouseEvent>{},
      view: <ViewApi>{
        calendar: {
          unselect: function () {
            console.log('unselect');
          },
        },
      },
    }
  ) => {
    component.availabilityFlag = true;
    component.checkOverlapping(selectInfo);
    selectInfo.view.calendar.unselect();
    tick(100);
    component.handleDateSelect(selectInfo);
    component.handleDateSelect(selectIn);
  }));
  it('should call handleDateSelect and set listing value', fakeAsync((
    selectInfo: DateSelectArg = {
      'start': new Date('2022-08-14T06:30:00+05:30'),
      'end': new Date('2022-08-14T06:35:00+05:30'),
      'startStr': '2022-08-14T06:30:00+05:30',
      'endStr': '2022-08-14T06:35:00+05:30',
      'allDay': false,
      jsEvent: <MouseEvent>{},
      view: <ViewApi>{
        calendar: {
          unselect: function () {
            console.log('unselect');
          },
        },
      },
    }
  ) => {
    component.availabilityFlag = true;
    const mockConfirm: any = spyOn(ConfirmationService.prototype, 'confirm').and.callFake(
      (c: any) => {
        return c.accept();
      }
    );
    const Response = {
      'data': {
        'reserved_from': '2022-06-18T18:15:00',
        'created_at': null,
        'id': 73,
        'reservation_type': false,
        'reserved_to': '2022-06-18T18:20:00',
        'fixture': 'taf_seattle_lab-1.7-fixture1',
        'user_id': 1,
      },
    };
    spyOn(reservationService, 'addEvent').and.returnValue(of(Response));
    tick(100);
    component.handleDateSelect(selectInfo);
  }));
  it('should call handleDateSelect and set listing value', fakeAsync((
    selectInfo: DateSelectArg = {
      'start': new Date('2022-07-29T00:00:00+05:30'),
      'end': new Date('2022-07-29T00:00:00+05:30'),
      'startStr': '2022-07-28',
      'endStr': '2022-07-29',
      'allDay': true,
      jsEvent: <MouseEvent>{},
      view: <ViewApi>{
        calendar: {
          unselect: function () {
            console.log('unselect');
          },
        },
      },
    }
  ) => {
    component.availabilityFlag = true;
    const mockConfirm: any = spyOn(ConfirmationService.prototype, 'confirm').and.callFake(
      (c: any) => {
        return c.accept();
      }
    );
    const Response = {
      'data': {
        'fixture': 'taf_seattle_lab-1.7-fixture1',
        'user_id': 1,
        'reservation_type': true,
        'reserved_from': '2022-07-28 00:00:00',
        'reserved_to': '2022-07-29 00:00:00',
        'created_at': null,
        'id': 325,
      },
    };
    spyOn(reservationService, 'addEvent').and.returnValue(of(Response));
    tick(100);
    component.handleDateSelect(selectInfo);
  }));
  it('should call handleDateSelect and handle error', fakeAsync((
    selectInfo: DateSelectArg = {
      'start': new Date('2022-08-04T06:30:00+05:30'),
      'end': new Date('2022-08-04T06:35:00+05:30'),
      'startStr': '2022-08-04T06:30:00+05:30',
      'endStr': '2022-08-04T06:35:00+05:30',
      'allDay': false,
      jsEvent: <MouseEvent>{},
      view: <ViewApi>{
        calendar: {
          unselect: function () {
            console.log('unselect');
          },
        },
      },
    },
    selectIn: DateSelectArg = {
      'start': new Date(new Date().getTime() + 2 * 60 * 60 * 1000),
      'end': new Date('2022-06-14T06:35:00+05:30'),
      'startStr': '2022-06-14T06:30:00+05:30',
      'endStr': '2022-06-14T06:35:00+05:30',
      'allDay': false,
      jsEvent: <MouseEvent>{},
      view: <ViewApi>{
        calendar: {
          unselect: function () {
            console.log('unselect');
          },
        },
      },
    }
  ) => {
    component.availabilityFlag = true;
    const mockConfirm: any = spyOn(ConfirmationService.prototype, 'confirm').and.callFake(
      (c: any) => {
        return c.accept();
      }
    );
    spyOn(reservationService, 'addEvent').and.returnValue(throwError(() => new Error('Error')));
    tick(1000);
    component.handleDateSelect(selectInfo);
    component.handleDateSelect(selectIn);
  }));
  it('should call handleEventClick and set the value', fakeAsync((
    info = {
      'start': new Date('2022-07-29T00:00:00+05:30'),
      'end': new Date('2022-07-29T00:00:00+05:30'),
      'startStr': '2022-07-28',
      'endStr': '2022-07-29',
      'allDay': false,
      event: {extendedProps: {reservation_type: true}},
      jsEvent: <MouseEvent>{},
      view: <ViewApi>{
        calendar: {
          unselect: function () {
            console.log('unselect');
          },
        },
      },
    }
  ) => {
    component.handleEventClick(info);
  }));
  it('should call handleEvents and set the value', fakeAsync((events: EventApi[] = []) => {
    expect(component.currentEvents).toEqual(events);
    component.handleEvents([]);
  }));
  it('should call checkOverlapping', fakeAsync((
    eventInfo = {start: '2022-08-24T19:30:00', end: '2022-08-24T20:30:00'}
  ) => {
    let result = false;
    component.currentEvents.forEach((d: any) => {
      if (
        (+d.start < +eventInfo.start && +eventInfo.start < +d.end) || //selection start date within the reservation
        (+d.start < +eventInfo.end && +eventInfo.end < +d.end) || //selection end date within the reservation
        (+eventInfo.start < +d.start && +eventInfo.end > +d.end) || //reservation within the selection
        (+eventInfo.start == +d.start && +eventInfo.end > +d.end) || //reservation and selection start date are same
        (+eventInfo.start < +d.start && +eventInfo.end == +d.end) //reservation and selection end date are same
      )
        result = true;
    });
    component.checkOverlapping(eventInfo);
    return result;
  }));
});
