import {DatePipe} from '@angular/common';
import {Component, OnInit} from '@angular/core';
import {FormControl, FormGroup, Validators} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {ConfirmationService, MessageService} from 'primeng/api';
import {debounceTime, distinctUntilChanged, switchMap, take} from 'rxjs';
import {ReservationModel} from 'src/app/core/models/ReservationModel';
import {AuthenticationService} from 'src/app/core/services/authentication.service';
import {ExecutorService} from 'src/app/core/services/executor.service';
import {FixtureControlListingService} from 'src/app/core/services/fixture-control-listing.service';

@Component({
  selector: 'app-test-profile',
  templateUrl: './test-profile.component.html',
  styleUrls: ['./test-profile.component.css'],
  providers: [ConfirmationService, MessageService, DatePipe],
})
export class TestProfileComponent implements OnInit {
  pageTitle = 'STAF test executor';
  profile_name = '';
  testDetails: any = {};
  loading = false;
  validRunName = true;
  validRunNameMsg = '';
  runNameForm!: FormGroup;
  showRunSuite = false;
  testSuiteForm!: FormGroup;
  readerList: any = [];
  regionList: any = [];
  testSuiteList: any = [];
  subTestSuiteList: any = [];
  readerId = '';
  regionId = '';
  testSuiteId = '';
  subTestSuiteId = '';
  profile_id = '';
  loadingSubmit = false;
  futureReservation = true;
  viewCalendar = true;
  reservationValid = true;
  loadingReservation = false;
  rows = 10;
  first = 0;
  reservationList: ReservationModel[] = [];
  myTotalRecords = 0;
  otherTotalRecords = 0;
  user_id = 0;
  selectedReservation: any = null;
  testRawdata: any = {};
  tokenData: any;
  visible = false;
  fixture_id = '';
  fixture_name = '';
  fixtureHistoryList: any[] = [];
  totalRecords = 0;
  availabilityStatus = '';
  availabilityFlag = false;
  user_name = '';
  events: any[] = [];
  showCalendar = false;
  loadMyEvents = false;
  loadOtherEvents = false;
  startDate: any;
  endDate: any;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private executorService: ExecutorService,
    private datepipe: DatePipe,
    private authenticationService: AuthenticationService,
    private fixtureControlListingService: FixtureControlListingService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {
    this.tokenData = this.authenticationService.decodeJwtToken();
    this.user_id = this.tokenData.identity;
    this.profile_name += this.route.snapshot.paramMap.get('profile_name');
    this.getProfileDetails(this.profile_name);
    this.initializeForm();
  }
  initializeForm() {
    this.testDetails.autoReserve = true;
    this.reservationValid = true;
    this.futureReservation = true;
    this.viewCalendar = true;
    this.visible = false;
    this.showCalendar = false;
    this.runNameForm = new FormGroup({
      runName: new FormControl(this.testDetails.runName, [
        Validators.required,
        Validators.pattern(/^(\s+\S+\s*)*(?!\s).*$/),
      ]),
      runComment: new FormControl(this.testDetails.runComment, []),
      autoReserve: new FormControl(this.testDetails.autoReserve),
    });
    this.runNameForm.controls['runName'].valueChanges
      .pipe(
        debounceTime(500),
        distinctUntilChanged(),
        switchMap((testName: string) => {
          return this.executorService.validateName({
            test_run_name: testName,
          });
        })
      )
      .subscribe((value: any) => {
        if (value.message) {
          this.validRunName = false;
          this.validRunNameMsg = value.message;
        } else if (!value.message) {
          this.validRunName = value.is_valid;
          this.validRunNameMsg = 'Run name already exists!';
        } else {
          this.validRunNameMsg = '';
        }
      });
  }
  getProfileDetails(profile_name: string) {
    this.executorService
      .getProfileDetails(profile_name)
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
          const test_type = data.test_type;
          const reader = data.reader;
          const region = data.region;
          this.testDetails.fixtureId = data.fixture;
          this.testDetails.fixtureName = data.fixture_name;
          this.testDetails.supportedTestGroup = '' + test_type.split('.')[0];
          this.testDetails.supportedTestId = data.test_type;
          this.testDetails.supportedTestName = '' + test_type.split('.')[1];
          this.testDetails.readerId = data.reader;
          this.testDetails.readerName = '' + reader.split('.')[1];
          this.testDetails.regionId = data.region;
          this.testDetails.regionName = '' + region.split('.')[1];
          this.testDetails.rfModeId = data.rf_mode;
          this.testDetails.rfModeName = this.getSecondPartArrayJoin(data.rf_mode);
          this.testDetails.channelId = data.channel;
          this.testDetails.channelName = this.getSecondPartArrayJoin(data.channel);
          this.testDetails.powerId = data.tx_power;
          this.testDetails.powerName = data.tx_power;
          this.testDetails.blfId = data.blf_offset;
          this.testDetails.blfName = this.getSecondPartArrayJoin(data.blf_offset);
          this.testDetails.timesId = data.t1_time;
          this.testDetails.timesName = this.getSecondPartArrayJoin(data.t1_time);
          this.testDetails.versionId = data.fw_version;
          this.testDetails.versionName = data.fw_version;
          this.testDetails.test_overrides = data.test_overrides;
          this.testDetails.test_overrides_raw_data = data.test_overrides_raw_data;
          this.testDetails.testOverride = false;
          this.testDetails.debug_mode = data.debug_mode;
          this.testDetails.runName = '';
          this.testDetails.runComment = '';
          this.testDetails.is_saved = false;
          this.testDetails.profile_name = '';
          this.readerId = this.testDetails.readerId;
          this.regionId = this.testDetails.regionId;
          this.profile_id = data.id;
          this.getFutureReservationList();
        },
        error: () => {
          this.handleError('Error loading data!');
        },
      });
  }
  getSecondPartArrayJoin(arr: any[]) {
    const temp: any = [];
    arr.forEach((x: any) => {
      if (x == 'hopping') {
        temp.push('Hopping');
      } else {
        temp.push(x.split('.')[1]);
      }
    });
    return temp.join();
  }
  getRunName() {
    const data = {
      test: this.testDetails.supportedTestName,
      reader: this.testDetails.readerName,
      region: this.testDetails.regionName,
      rf_mode: this.testDetails.rfModeName,
      channel: this.testDetails.channelName,
      tx_power: this.testDetails.powerName,
      t1_times: this.testDetails.timesName,
      blf_errors: this.testDetails.blfName,
    };
    this.loading = true;
    this.executorService
      .getRunName(data)
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
          this.runNameForm.controls['runName'].setValue(data.test_run_name);
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.handleError('Error loading data!');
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
  prevPage() {
    this.router.navigate(['staf/test_profile_list']);
  }
  getFutureReservationList() {
    this.loading = true;
    this.fixtureControlListingService
      .getFutureReservationList(this.first + 1, this.rows, this.user_id, this.testDetails.fixtureId)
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
          this.selectedReservation = this.reservationList[0];
          this.myTotalRecords = data.total_rows;
          this.loading = false;
        },
        error: (error: any) => {
          this.loading = false;
          this.handleError('Error loading data!');
        },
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
  getFixtureAvailabilityStatus() {
    this.fixtureControlListingService
      .getFixtureAvailabilityStatus(this.fixture_id)
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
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
          this.loadingReservation = false;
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
          this.handleError('Error loading user details!');
        },
      });
  }
  autoReserveChange(event: any) {
    if (event.checked) {
      this.futureReservation = true;
      this.viewCalendar = true;
      this.reservationValid = true;
    } else {
      this.futureReservation = false;
      this.viewCalendar = false;
      this.reservationValid = false;
    }
  }
  submit() {
    this.loadingSubmit = true;
    this.testDetails.autoReserve = this.runNameForm.controls['autoReserve'].value;
    if (this.testDetails.autoReserve) {
      this.testDetails.reservationId = null;
    } else {
      this.testDetails.reservationId = this.selectedReservation.id;
    }
    this.testDetails.runName = this.runNameForm.controls['runName'].value;
    this.testDetails.runComment = this.runNameForm.controls['runComment'].value;
    this.executorService
      .createRun(this.testDetails, this.testDetails.test_overrides_raw_data)
      .pipe(take(1))
      .subscribe({
        next: (res) => {
          this.loadingSubmit = false;
          this.messageService.add({
            severity: 'success',
            summary: 'Confirmed',
            detail: 'Test created successfully!',
          });
          setTimeout(() => {
            this.router.navigate(['staf/test_run/', this.testDetails.runName]);
          }, 1000);
        },
        error: () => {
          this.loadingSubmit = false;
          this.handleError('Error loading data!');
        },
      });
  }
  showDialog() {
    this.loadingReservation = true;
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
    this.getUserName(this.user_id);
    this.fixture_id = this.testDetails.fixtureId;
    this.getFixtureAvailabilityStatus();
    this.getReservations();
    this.visible = true;
    this.showCalendar = true;
  }
  cancel() {
    this.availabilityStatus = '';
    this.availabilityFlag = false;
    this.events = [];
    this.visible = false;
    this.showCalendar = false;
    this.loadMyEvents = false;
    this.loadOtherEvents = false;
    this.fixtureControlListingService
      .getFutureReservationList(this.first + 1, this.rows, this.user_id, this.testDetails.fixtureId)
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
          this.selectedReservation = this.reservationList[0];
          this.reservationValid = false;
          if (this.reservationList[0]) {
            this.testDetails.reservationId = this.selectedReservation.id;
          }
          this.myTotalRecords = data.total_rows;
          this.loading = false;
        },
        error: (error: any) => {
          this.loading = false;
          this.handleError('Error loading data!');
        },
      });
  }
  onRunTestSuiteChange(event: any) {
    if (event.checked) {
      this.runNameForm.controls['runName'].reset();
      this.runNameForm.controls['runComment'].reset();
      this.runNameForm.controls['runName'].disable();
      this.runNameForm.controls['runComment'].disable();
      this.runNameForm.updateValueAndValidity();
      this.showRunSuite = true;
      this.testSuiteForm = new FormGroup({
        readerId: new FormControl(this.readerId, [Validators.required]),
        regionId: new FormControl(this.regionId, [Validators.required]),
        testSuiteId: new FormControl(this.testSuiteId, [Validators.required]),
        subTestSuiteId: new FormControl(this.subTestSuiteId, [Validators.required]),
      });
      this.getReaderList();
      this.getRegionList();
      this.getTestSuiteList();
    } else {
      this.initializeForm();
      this.showRunSuite = false;
      this.readerId = this.testDetails.readerId;
      this.regionId = this.testDetails.regionId;
      this.testSuiteId = '';
      this.subTestSuiteId = '';
    }
  }
  getReaderList() {
    this.executorService
      .getReader(this.testDetails.supportedTestId, this.testDetails.fixtureId)
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
          this.readerList = data;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.handleError('Error loading data!');
        },
      });
  }
  getRegionList() {
    this.readerId = this.testSuiteForm?.controls['readerId'].value;
    this.executorService
      .getRegion(this.testDetails.supportedTestId, this.readerId, this.testDetails.fixtureId)
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
          this.regionList = data[0].items;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.handleError('Error loading data!');
        },
      });
  }
  getTestSuiteList() {
    this.regionId = this.testSuiteForm?.controls['regionId'].value;
    this.executorService
      .getTestSuiteList(this.testDetails.supportedTestId, this.readerId, this.regionId)
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
          this.testSuiteList = data[0].items;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.handleError('Error loading data!');
        },
      });
  }
  getSubTestSuiteList() {
    this.testSuiteId = this.testSuiteForm?.controls['testSuiteId'].value;
    this.executorService
      .getSubTestSuiteList(
        this.testDetails.supportedTestId,
        this.readerId,
        this.regionId,
        this.testSuiteId
      )
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
          this.subTestSuiteList = data[0].items;
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.handleError('Error loading data!');
        },
      });
  }
  testSuiteRun() {
    this.subTestSuiteId = this.testSuiteForm?.controls['subTestSuiteId'].value;
    const testSuiteData = {
      'test_type': this.testDetails.supportedTestId,
      'reader': this.readerId,
      'region': this.regionId,
      'test_suite': this.testSuiteId,
      'sub_test_suite': this.subTestSuiteId,
      'profile_id': this.profile_id,
    };
    this.loading = true;
    this.executorService
      .testSuiteRun(testSuiteData)
      .pipe(take(1))
      .subscribe({
        next: (res: any) => {
          this.loading = false;
          this.messageService.add({
            severity: 'success',
            summary: 'Confirmed',
            detail: 'Test suite executed successfully!',
          });
          setTimeout(() => {
            this.router.navigate(['staf/test_suite_run/', res.data.id]);
          }, 1000);
        },
        error: () => {
          this.loading = false;
          this.handleError('Error loading data!');
        },
      });
  }
}
