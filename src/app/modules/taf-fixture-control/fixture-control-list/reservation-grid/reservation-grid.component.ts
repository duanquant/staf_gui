import {DatePipe} from '@angular/common';
import {Component, OnInit, ViewChild} from '@angular/core';
import {ConfirmationService, LazyLoadEvent, MessageService} from 'primeng/api';
import {take} from 'rxjs/operators';
import {ReservationModel} from 'src/app/core/models/ReservationModel';
import {AuthenticationService} from 'src/app/core/services/authentication.service';
import {FixtureControlListingService} from 'src/app/core/services/fixture-control-listing.service';
import {Table} from 'primeng/table';

@Component({
  selector: 'staf-reservation-grid',
  templateUrl: './reservation-grid.component.html',
  styleUrls: ['./reservation-grid.component.css'],
  providers: [ConfirmationService, MessageService, DatePipe],
})
export class ReservationGridComponent implements OnInit {
  @ViewChild('myResTable')
  myTable!: Table;
  @ViewChild('otherResTable')
  otherTable!: Table;
  reservationList: ReservationModel[] = [];
  otherReservationList: ReservationModel[] = [];
  myTotalRecords = 0;
  otherTotalRecords = 0;
  rows = 10;
  loading = false;
  user_id = 0;
  pageTitle = 'Reservations';
  tokenData: any;

  constructor(
    private fixtureControlListingService: FixtureControlListingService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
    private datepipe: DatePipe,
    private authenticationService: AuthenticationService
  ) {}

  ngOnInit() {
    this.loading = true;
    this.tokenData = this.authenticationService.decodeJwtToken();
    this.user_id = this.tokenData.identity;
  }
  getMyReservationList(event: LazyLoadEvent) {
    this.loading = true;
    this.fixtureControlListingService
      .getMyReservationList(<number>event.first + 1, <number>event.rows, this.user_id)
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
          const tempList = data.results;
          this.reservationList = [];
          tempList.forEach((reservation: ReservationModel) => {
            const newData = {
              'testActive': this.checkActiveReservation(
                reservation.reserved_from,
                reservation.reserved_to
              ),
            };
            this.reservationList.push({...reservation, ...newData});
          });
          this.myTotalRecords = data.total_rows;
          this.loading = false;
        },
        error: (error: any) => {
          this.loading = false;
          this.handleError('Error loading reservation list!');
        },
      });
  }
  getOtherReservationList(event: LazyLoadEvent) {
    this.loading = true;
    this.fixtureControlListingService
      .getOtherReservationList(<number>event.first + 1, <number>event.rows)
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
          this.otherReservationList = <ReservationModel[]>data.results;
          this.otherTotalRecords = data.total_rows;
          this.loading = false;
        },
        error: (error: any) => {
          this.loading = false;
          this.handleError('Error loading reservation list!');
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
  checkActiveReservation(fromDate: any, toDate: any) {
    const today = new Date().getTime();
    fromDate = new Date(fromDate).getTime();
    toDate = new Date(toDate).getTime();
    return (
      (+fromDate < +today && +today < +toDate) || // within the reservation
      +today == +fromDate || // start date are same
      +today == +toDate // end date are same
    );
  }
  releaseReservation(id: number, reserved_from: Date, reserved_to: Date) {
    if (new Date(reserved_to).getTime() <= new Date().getTime()) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Reservation already expired!',
      });
      setTimeout(() => {
        this.myTable.first = 0;
        this.otherTable.first = 0;
        this.getMyReservationList({first: 0, rows: this.rows});
      }, 500);
    } else {
      this.confirmationService.confirm({
        message: 'Do you want to release this reservation?',
        header: 'Release Confirmation',
        acceptLabel: 'Continue',
        rejectLabel: 'Discard',
        icon: 'pi pi-info-circle',
        accept: () => {
          const fromDate = this.datepipe.transform(new Date(reserved_from), 'yyyy-MM-dd HH:mm:ss');
          const newDate = this.datepipe.transform(new Date(), 'yyyy-MM-dd HH:mm:ss');
          this.fixtureControlListingService
            .releaseReservation(id, fromDate, newDate)
            .pipe(take(1))
            .subscribe({
              next: (data: any) => {
                this.messageService.clear();
                this.messageService.add({
                  severity: 'success',
                  summary: 'Confirmed',
                  detail: 'Reservation release successfully!',
                });
                setTimeout(() => {
                  this.myTable.first = 0;
                  this.otherTable.first = 0;
                  this.getMyReservationList({first: 0, rows: this.rows});
                }, 500);
              },
              error: (error: any) => {
                this.handleError('Error release reservation!');
              },
            });
        },
      });
    }
  }
  deleteReservation(id: number, reserved_from: Date) {
    if (new Date(reserved_from).getTime() <= new Date().getTime()) {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Reservation already active!',
      });
      setTimeout(() => {
        this.myTable.first = 0;
        this.otherTable.first = 0;
        this.getMyReservationList({first: 0, rows: this.rows});
      }, 500);
    } else {
      this.confirmationService.confirm({
        message: 'Do you want to delete this reservation?',
        header: 'Delete Confirmation',
        acceptLabel: 'Continue',
        rejectLabel: 'Discard',
        icon: 'pi pi-info-circle',
        accept: () => {
          this.fixtureControlListingService
            .deleteReservation(id)
            .pipe(take(1))
            .subscribe({
              next: (data: any) => {
                this.messageService.clear();
                this.messageService.add({
                  severity: 'success',
                  summary: 'Confirmed',
                  detail: 'Reservation deleted successfully!',
                });
                setTimeout(() => {
                  this.myTable.first = 0;
                  this.otherTable.first = 0;
                  this.getMyReservationList({first: 0, rows: this.rows});
                }, 500);
              },
              error: (error: any) => {
                this.handleError('Error delete reservation!');
              },
            });
        },
      });
    }
  }
}
