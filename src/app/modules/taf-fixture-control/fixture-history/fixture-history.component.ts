import {DatePipe} from '@angular/common';
import {Component, OnInit} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {LazyLoadEvent, MessageService} from 'primeng/api';
import {take} from 'rxjs';
import {AuthenticationService} from 'src/app/core/services/authentication.service';
import {FixtureControlListingService} from 'src/app/core/services/fixture-control-listing.service';
@Component({
  selector: 'app-fixture-history',
  templateUrl: './fixture-history.component.html',
  styleUrls: ['./fixture-history.component.css'],
  providers: [MessageService, DatePipe],
})
export class FixtureHistoryComponent implements OnInit {
  fixture_id = '';
  fixture_name = '';
  fixtureHistoryList: any[] = [];
  totalRecords = 0;
  rows = 10;
  loading = false;
  availabilityStatus = '';
  availabilityFlag = false;
  pageTitle = '';
  user_id = 0;
  user_name = '';
  events: any[] = [];
  showCalendar = false;
  loadMyEvents = false;
  loadOtherEvents = false;
  tokenData: any;
  startDate: any;
  endDate: any;

  constructor(
    private fixtureControlListingService: FixtureControlListingService,
    private authenticationService: AuthenticationService,
    private messageService: MessageService,
    private route: ActivatedRoute,
    private router: Router,
    private datepipe: DatePipe
  ) {
    this.startDate = new Date(
      new Date().setDate(new Date().getDate() - new Date().getDay())
    ).toDateString();
    const temp = new Date(new Date().setDate(new Date().getDate() - new Date().getDay()));
    this.endDate = new Date(temp.setDate(new Date(temp).getDate() + 7)).toDateString();
    this.startDate = this.datepipe.transform(
      new Date(new Date(this.startDate).getTime() - 1000),
      'yyyy-MM-dd HH:mm:ss'
    );
    this.endDate = this.datepipe.transform(
      new Date(new Date(this.endDate).getTime() - 1000),
      'yyyy-MM-dd HH:mm:ss'
    );
  }

  ngOnInit() {
    this.tokenData = this.authenticationService.decodeJwtToken();
    this.user_id = this.tokenData.identity;
    this.getUserName(this.user_id);
    this.fixture_id += this.route.snapshot.paramMap.get('fixtureId');
    this.getFixtureAvailabilityStatus();
    this.getReservations();
    this.loading = true;
    if (this.router.url.indexOf('calendar') > -1) {
      this.viewCalendar();
    }
  }
  getFixtureAvailabilityStatus() {
    // for debug
    console.log(this.fixture_id)


    this.fixtureControlListingService
      .getFixtureAvailabilityStatus(this.fixture_id)
      // .getFixtureAvailabilityStatus("3") here as well, we need something like this instead
      
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
          this.loading = false;
          this.fixture_name = data.fixture;

          this.pageTitle = data.fixture;
          this.availabilityFlag = data.is_available;
          if (!data.is_available) {
            this.availabilityStatus = `In use by ${data.user} until ${this.datepipe.transform(
              data.use_until,
              'yyyy-MM-dd hh:mm a'
            )} </br>`;
            if (data.next_reservation) {
              this.availabilityStatus += `Next Reservation : ${data.next_reservation} </br>`;
            }
            this.availabilityStatus += `Open Availability : ${this.datepipe.transform(
              data.open_availability_from,
              'yyyy-MM-dd hh:mm a'
            )}`;
          } else if (!data.available_to) {
            this.availabilityStatus = `Available until ${this.datepipe.transform(
              data.available_until,
              'yyyy-MM-dd hh:mm a'
            )}`;
          } else {
            this.availabilityStatus = `Available`;
          }
        },
        error: (error: any) => {
          this.handleError('Error loading fixture status!');
        },
      });
  }
  getFixtureHistoryList(event: LazyLoadEvent) {
    this.loading = true;
    this.fixtureControlListingService
      .getFixtureHistoryList(
        <number>event.first + 1,
        <number>event.rows,
        this.fixture_id,
        <string>event.sortField,
        <number>event.sortOrder > 0 ? 'asc' : 'desc'
      )
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
          this.fixtureHistoryList = data.results;
          this.totalRecords = data.total_rows;
          this.loading = false;
        },
        error: (error: any) => {
          this.loading = false;
          this.handleError('Error loading fixture history!');
        },
      });
  }
  handleError(msg: string) {
    this.messageService.clear();
    this.messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: msg,
    });
  }
  viewCalendar() {
    this.showCalendar = true;
  }
  getReservations() {
    this.events = [];
    this.fixtureControlListingService
      .getMyReservationList(1, 10000, this.user_id, this.startDate, this.endDate, this.fixture_id)
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
          const tempList = data.results;
          tempList.forEach((reservation: any) => {
            this.events.push({
              id: reservation.id,
              title: reservation.user_name,
              start: new Date(reservation.reserved_from),
              end: new Date(reservation.reserved_to),
              startEditable:
                !reservation.reservation_type &&
                (new Date() < new Date(reservation.reserved_from) ? true : false),
              backgroundColor: reservation.reservation_type ? '#D1D0CE' : 'Turquoise',
              borderColor: reservation.reservation_type ? '#D1D0CE' : '',
              textColor: reservation.reservation_type ? '#3A3B3C' : 'black',
              extendedProps: {
                reservation_type: reservation.reservation_type,
                description: reservation.test_run_name,
              },
              editable: !reservation.reservation_type,
            });
          });
          this.loadMyEvents = true;
        },
      });
    this.fixtureControlListingService
      .getOtherReservationList(1, 10000, this.startDate, this.endDate, this.fixture_id)
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
          const tempList = data.results;
          tempList.forEach((reservation: any) => {
            this.events.push({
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
            });
          });
          this.loadOtherEvents = true;
        },
      });
  }
  getUserName(id: number) {
    this.authenticationService
      .getUserDetails(this.user_id)
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
          this.user_name = data.username;
        },
        error: (error: any) => {
          this.loading = false;
          this.handleError('Error loading user details!');
        },
      });
  }

  goBack(): void {
    this.router.navigate(['/fixture-control']);
  }
}
