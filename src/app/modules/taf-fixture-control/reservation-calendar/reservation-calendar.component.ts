import {DatePipe} from '@angular/common';
import {Component, Input, OnInit, ViewChild} from '@angular/core';
import {DateSelectArg, EventApi, FullCalendarComponent} from '@fullcalendar/angular';
import {ConfirmationService, MessageService} from 'primeng/api';
import {take} from 'rxjs';
import {FixtureControlListingService} from 'src/app/core/services/fixture-control-listing.service';
import {ReservationService} from 'src/app/core/services/reservation.service';

@Component({
  selector: 'app-reservation-calendar',
  templateUrl: './reservation-calendar.component.html',
  styleUrls: ['./reservation-calendar.component.css'],
  providers: [ConfirmationService, MessageService, DatePipe],
})
export class ReservationCalendarComponent implements OnInit {
  //, AfterViewInit {
  @Input() events: any[] = [];
  @Input() fixture_id = '';
  @Input() fixture_name = '';
  @Input() availabilityFlag = false;
  @Input() availabilityStatus = '';
  @Input() user_id = 0;
  @Input() user_name = '';
  @ViewChild('fullcalendar')
  calendarComponent!: FullCalendarComponent;
  pageTitle = '';
  loading = false;
  loadingDetail = false;
  currentEvents: EventApi[] = [];
  calendarOptions: any;
  visibleTest = false;
  reports: any = [];
  data: any;
  options: any;
  chartData: any = [];
  label: any = [];
  color: any = [];

  constructor(
    private fixtureControlListingService: FixtureControlListingService,
    private reservationService: ReservationService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
    private datePipe: DatePipe
  ) {}
  ngOnInit(): void {
    this.pageTitle = this.fixture_name;
    this.initializeCalendar();
  }
  initializeCalendar() {
    this.calendarOptions = {
      initialDate: new Date(),
      initialView: 'timeGridWeek',
      headerToolbar: {
        left: 'prev,next today',
        center: 'title',
        right: 'timeGridWeek,timeGridDay',
      },
      customButtons: {
        prev: {
          click: this.onPreClick.bind(this),
        },
        next: {
          click: this.onNextClick.bind(this),
        },
        today: {
          text: 'today',
          click: this.onTodayClick.bind(this),
        },
      },
      editable: true,
      selectable: true,
      selectMirror: true,
      dayMaxEvents: true,
      slotDuration: '00:05',
      eventOverlap: false,
      eventTimeFormat: {
        hour: 'numeric',
        minute: '2-digit',
        meridiem: 'short',
      },
      displayEventEnd: true,
      initialEvents: this.events,
      eventDrop: this.handleEventDrop.bind(this),
      select: this.handleDateSelect.bind(this),
      eventsSet: this.handleEvents.bind(this),
      eventResize: this.handleEventResize.bind(this),
      eventClick: this.handleEventClick.bind(this),
    };
  }
  onPreClick() {
    this.calendarComponent.getApi().prev();
    this.onClick();
  }
  onNextClick() {
    this.calendarComponent.getApi().next();
    this.onClick();
  }
  onTodayClick() {
    this.calendarComponent.getApi().today();
    this.onClick();
  }
  onClick() {
    this.calendarComponent.getApi().removeAllEvents();
    const startDate = this.datePipe.transform(
      new Date(new Date(this.calendarComponent.getApi().view.activeStart).getTime() - 1000),
      'yyyy-MM-dd HH:mm:ss'
    );
    const endDate = this.datePipe.transform(
      new Date(new Date(this.calendarComponent.getApi().view.activeEnd).getTime() - 1000),
      'yyyy-MM-dd HH:mm:ss'
    );
    this.getMyEvents(startDate, endDate);
    this.getOtherEvents(startDate, endDate);
  }
  getMyEvents(startDate: any, endDate: any) {
    this.fixtureControlListingService
      .getMyReservationList(1, 10000, this.user_id, startDate, endDate, this.fixture_id)
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
          const tempList = data.results;
          tempList.forEach((reservation: any) => {
            const v = {
              id: reservation.id,
              title: reservation.user_name,
              start: new Date(reservation.reserved_from),
              end: new Date(reservation.reserved_to),
              startEditable:
                !reservation.reservation_type && new Date() < new Date(reservation.reserved_from)
                  ? true
                  : false,
              backgroundColor: reservation.reservation_type ? '#D1D0CE' : 'Turquoise',
              borderColor: reservation.reservation_type ? '#D1D0CE' : '',
              textColor: reservation.reservation_type ? '#3A3B3C' : 'black',
              extendedProps: {
                reservation_type: reservation.reservation_type,
                description: reservation.test_run_name,
              },
              editable: !reservation.reservation_type,
            };
            this.calendarComponent.getApi().addEvent(v);
          });
        },
      });
  }
  getOtherEvents(startDate: any, endDate: any) {
    this.fixtureControlListingService
      .getOtherReservationList(1, 10000, startDate, endDate, this.fixture_id)
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
          const tempList = data.results;
          tempList.forEach((reservation: any) => {
            const v = {
              id: reservation.id,
              title: reservation.user_name,
              start: new Date(reservation.reserved_from),
              end: new Date(reservation.reserved_to),
              editable: false,
              backgroundColor: reservation.reservation_type ? '#D1D0CE' : 'Orchid',
              borderColor: reservation.reservation_type ? '#D1D0CE' : '',
              textColor: reservation.reservation_type ? '#3A3B3C' : 'black',
              extendedProps: {
                reservation_type: reservation.reservation_type,
                description: reservation.test_run_name,
              },
            };
            this.calendarComponent.getApi().addEvent(v);
          });
        },
      });
  }
  handleEventClick(info: any) {
    if (info.event.extendedProps.reservation_type) {
      this.messageService.add({
        key: 'myKey2',
        severity: 'info',
        summary: 'Not Editable',
        detail:
          '<a href="staf/test_run/' +
          info.event.extendedProps.description +
          '" target="_blank">Test Run : ' +
          info.event.extendedProps.description +
          '</a>',
      });
    } else {
      this.visibleTest = true;
      this.loadingDetail = true;
      this.label = [];
      this.chartData = [];
      this.color = [];
      this.fixtureControlListingService
        .getReservationDetails(info.event.id)
        .pipe(take(1))
        .subscribe({
          next: (data: any) => {
            this.reports = data;
            if (!this.reports.overdue) {
              this.label.push('Idle time');
              this.chartData.push(this.reports.idle_time_min);
              this.color.push('#b8fa34');
            }
            this.reports.test_run_name.forEach((x: any) => {
              this.label.push(x.test_run_name);
              this.chartData.push(x.estimated_time);
              let tempList = this.getRandomColor();
              while (this.color.includes(tempList)) {
                tempList = this.getRandomColor();
              }
              this.color.push(tempList);
            });
            this.data = {
              labels: this.label,
              datasets: [
                {
                  data: this.chartData,
                  backgroundColor: this.color,
                  hoverBackgroundColor: this.color,
                },
              ],
            };
            this.options = {
              cutout: '60%',
              // aspectRatio: 2,
            };
            this.loadingDetail = false;
          },
          error: (error: any) => {
            this.loadingDetail = false;
            this.handleError('Error loading data!');
          },
        });
    }
  }
  getRandomColor() {
    const color = Math.floor(0x1000000 * Math.random()).toString(16);
    return '#' + ('000000' + color).slice(-6);
  }
  handleEventDrop(eventDropInfo: any) {
    if (new Date(eventDropInfo.oldEvent.endStr) < new Date()) {
      eventDropInfo.revert();
      this.messageService.add({
        key: 'myKey1',
        severity: 'error',
        summary: 'Error',
        detail: 'Reservation already expired!',
      });
    } else if (new Date(eventDropInfo.event.start) < new Date()) {
      eventDropInfo.revert();
      this.messageService.add({
        key: 'myKey1',
        severity: 'info',
        summary: 'Invalid',
        detail: 'Past date / time reservations are not allowed.',
      });
      this.onClick();
    } else {
      this.confirmationService.confirm({
        message:
          'Reservation was dropped on ' +
          this.datePipe.transform(eventDropInfo.event.start, 'yyyy-MM-dd hh:mm a'),
        header: 'Reservation Update',
        icon: 'pi pi-info-circle',
        accept: () => {
          this.reservationService
            .updateEvent({
              'id': parseInt(eventDropInfo.event.id),
              'start': this.datePipe.transform(
                new Date(eventDropInfo.event.start),
                'yyyy-MM-dd HH:mm:ss'
              ),
              'end': this.datePipe.transform(
                new Date(eventDropInfo.event.end),
                'yyyy-MM-dd HH:mm:ss'
              ),
            })
            .pipe(take(1))
            .subscribe({
              next: (data: any) => {
                if (data.data) {
                  this.messageService.add({
                    key: 'myKey1',
                    severity: 'success',
                    summary: 'Confirmed',
                    detail: 'Reservation updated successfully!',
                  });
                } else if (data.message) {
                  eventDropInfo.revert();
                  this.handleError(data.message);
                }
                this.onClick();
              },
              error: (error: any) => {
                this.handleError('Error updating reservation!');
              },
            });
        },
        reject: () => {
          eventDropInfo.revert();
          this.onClick();
        },
      });
    }
  }
  handleDateSelect(selectInfo: DateSelectArg) {
    if (new Date(selectInfo.start) < new Date()) {
      selectInfo.view.calendar.unselect();
      this.messageService.add({
        key: 'myKey1',
        severity: 'info',
        summary: 'Invalid',
        detail: 'Past date / time reservations are not allowed.',
      });
    } else if (this.checkOverlapping(selectInfo)) {
      selectInfo.view.calendar.unselect();
      this.messageService.add({
        key: 'myKey1',
        severity: 'info',
        summary: 'Invalid',
        detail: 'Overlapping of events are not allowed.',
      });
      this.onClick();
    } else {
      this.confirmationService.confirm({
        message:
          'Reservation from ' +
          this.datePipe.transform(selectInfo.start, 'yyyy-MM-dd hh:mm a') +
          ' to ' +
          this.datePipe.transform(selectInfo.end, 'yyyy-MM-dd hh:mm a'),
        header: 'Reservation',
        icon: 'pi pi-info-circle',
        accept: () => {
          this.loading = true;
          const title = 'Reservation from ' + selectInfo.start + ' to ' + selectInfo.end;
          const calendarApi = selectInfo.view.calendar;
          calendarApi.unselect();
          if (title) {
            let from = selectInfo.startStr;
            let to = selectInfo.endStr;
            if (selectInfo.allDay) {
              from = new Date(selectInfo.start).toString();
              to = new Date(selectInfo.end).toString();
            }
            this.reservationService
              .addEvent({
                'fixture': this.fixture_id,
                'fixture_name': this.fixture_name,
                'user_id': this.user_id,
                'reserved_from': this.datePipe.transform(new Date(from), 'yyyy-MM-dd HH:mm:ss'),
                'reserved_to': this.datePipe.transform(new Date(to), 'yyyy-MM-dd HH:mm:ss'),

                'reservation_type': false,
              })
              .pipe(take(1))
              .subscribe({
                next: (data: any) => {
                  if (data.data) {
                    const event = {
                      id: data.data.id,
                      title: this.user_name,
                      start: new Date(from),
                      end: new Date(to),
                      allDay: selectInfo.allDay,
                    };
                    calendarApi.addEvent(event);
                    this.messageService.add({
                      key: 'myKey1',
                      severity: 'success',
                      summary: 'Confirmed',
                      detail: 'Reservation created successfully!',
                    });
                  } else if (data.message) {
                    this.handleError(data.message);
                  }
                  this.onClick();
                  this.loading = false;
                },
                error: (error: any) => {
                  this.loading = false;
                  this.handleError('Error creating reservation!');
                },
              });
          }
        },
      });
    }
  }
  handleEvents(events: EventApi[]) {
    this.currentEvents = events;
  }
  handleEventResize(eventResizeInfo: any) {
    if (new Date(eventResizeInfo.oldEvent.end) < new Date()) {
      eventResizeInfo.revert();
      this.messageService.add({
        key: 'myKey1',
        severity: 'error',
        summary: 'Error',
        detail: 'Reservation already expired!',
      });
    } else {
      this.confirmationService.confirm({
        message:
          'Reservation was ended on ' +
          this.datePipe.transform(eventResizeInfo.event.end, 'yyyy-MM-dd hh:mm a'),
        header: 'Reservation Update',
        icon: 'pi pi-info-circle',
        accept: () => {
          this.reservationService
            .updateEvent({
              'id': parseInt(eventResizeInfo.event.id),
              'start': this.datePipe.transform(
                new Date(eventResizeInfo.event.start),
                'yyyy-MM-dd HH:mm:ss'
              ),
              'end': this.datePipe.transform(
                new Date(eventResizeInfo.event.end),
                'yyyy-MM-dd HH:mm:ss'
              ),
            })
            .pipe(take(1))
            .subscribe({
              next: (data: any) => {
                if (data.data) {
                  this.messageService.add({
                    key: 'myKey1',
                    severity: 'success',
                    summary: 'Confirmed',
                    detail: 'Reservation updated successfully!',
                  });
                } else if (data.message) {
                  eventResizeInfo.revert();
                  this.handleError(data.message);
                }
                this.onClick();
              },
              error: (error: any) => {
                this.handleError('Error updating reservation!');
              },
            });
        },
        reject: () => {
          eventResizeInfo.revert();
          this.onClick();
        },
      });
    }
  }
  handleError(msg: string) {
    this.messageService.clear();
    this.messageService.add({
      key: 'myKey1',
      severity: 'error',
      summary: 'Error',
      detail: msg,
    });
  }
  checkOverlapping(eventInfo: any) {
    let flag = false;
    this.currentEvents.forEach((d: any) => {
      if (
        (+d.start < +eventInfo.start && +eventInfo.start < +d.end) || //selection start date within the reservation
        (+d.start < +eventInfo.end && +eventInfo.end < +d.end) || //selection end date within the reservation
        (+eventInfo.start < +d.start && +eventInfo.end > +d.end) || //reservation within the selection
        (+eventInfo.start == +d.start && +eventInfo.end > +d.end) || //reservation and selection start date are same
        (+eventInfo.start < +d.start && +eventInfo.end == +d.end) //reservation and selection end date are same
      )
        flag = true;
    });
    return flag;
  }
}
