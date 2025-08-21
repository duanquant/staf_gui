import {trimTrailingNulls} from '@angular/compiler/src/render3/view/util';
import {DatePipe} from '@angular/common';
import {Component, OnInit} from '@angular/core';
import {FormBuilder, FormControl, FormGroup, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {ConfirmationService, MessageService} from 'primeng/api';
import {debounceTime, distinctUntilChanged, forkJoin, switchMap, take} from 'rxjs';
import {ReservationModel} from 'src/app/core/models/ReservationModel';
import {TestModel} from 'src/app/core/models/TestModel';
import {AuthenticationService} from 'src/app/core/services/authentication.service';
import {ExecutorService} from 'src/app/core/services/executor.service';
import {FixtureControlListingService} from 'src/app/core/services/fixture-control-listing.service';
@Component({
  selector: 'staf-test-add',
  templateUrl: './test-add.component.html',
  styleUrls: ['./test-add.component.css'],
  providers: [ConfirmationService, MessageService, DatePipe],
})
export class TestAddComponent implements OnInit {
  pageTitleExecutor = 'STAF Test Executor';
  activeIndex = 0;
  testDetails: TestModel = {};
  loading = false;
  loadingRunName = false;
  loadingReservation = false;
  showFixtureList = false;
  validRunName = true;
  validRunNameMsg = '';
  validProfileName = true;
  futureReservation = true;
  viewCalendar = true;
  reservationValid = true;
  validProfileNameMsg = '';
  fixtureList: any = [];
  supportedTestList: any = [];
  readerList: any = [];
  regionList: any = [];
  rfModeList: any = [];
  channelList: any = [];
  powerList: any = [];
  timesList: any = [];
  blfList: any = [];
  versionList: any = [];
  testDefaultList: any = [];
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
  pageTitle = '';
  user_name = '';
  events: any[] = [];
  showCalendar = false;
  loadMyEvents = false;
  loadOtherEvents = false;
  startDate: any;
  endDate: any;
  rfrLogLevelList: any = [];

  fixtureForm!: FormGroup;
  supportedTestForm!: FormGroup;
  readerForm!: FormGroup;
  regionForm!: FormGroup;
  runNameForm!: FormGroup;
  channelForm!: FormGroup;
  testDefaultForm!: FormGroup;
  reservationForm!: FormGroup;
  GetRFModes: any;
  GetChannels: any;

  selectedFixtureId!: any;
  selectedSupportedTestId!: any;
  selectedReaderId!: any;
  selectedRegionId!: any;
  selectedRfModeId!: any;
  selectedChannelId!: any;
  selectedPowerId!: any;
  selectedTimesId!: any;
  selectedBlfId!: any;
  selectedVersionId!: any;
  selectedrfrLogLevelId!: any;

  // new add:
  fixtures = ['STAF - VT - SD', 'STAF - VT - BH', 'STAF - MR - SD', 'STAF - SR - SD'];
  supportingTests = ['VT Test', 'SR Test']; // add more later
  regions = ['FGX', 'EU1', 'EU2'];

  selectedFixture: string = '';
  selectedSupportingTest: string = '';
  selectedRegion: string = '';

  gateways = [
  { id: 1, name: 'Gateway 1', ip: '192.168.0.1', interferer: false, enabled: true },
  { id: 2, name: 'Gateway 2', ip: '192.168.0.2', interferer: false, enabled: true },
  { id: 3, name: 'Gateway 3', ip: '192.168.0.3', interferer: false, enabled: false },
  { id: 4, name: 'Gateway 4', ip: '192.168.0.4', interferer: false, enabled: false },
  { id: 5, name: 'Gateway 5', ip: '192.168.0.5', interferer: false, enabled: false },
  { id: 6, name: 'Gateway 6', ip: '192.168.0.6', interferer: false, enabled: false },
  { id: 7, name: 'Gateway 7', ip: '192.168.0.7', interferer: false, enabled: false },
  { id: 8, name: 'Gateway 8', ip: '192.168.0.8', interferer: false, enabled: false },
  { id: 9, name: 'Gateway 9', ip: '192.168.0.9', interferer: false, enabled: false },
  { id: 10, name: 'Gateway 10', ip: '192.168.0.10', interferer: false, enabled: false },
  { id: 11, name: 'Gateway 11', ip: '192.168.0.11', interferer: false, enabled: false },
  { id: 12, name: 'Gateway 12', ip: '192.168.0.12', interferer: false, enabled: false },
  { id: 13, name: 'Gateway 13', ip: '192.168.0.13', interferer: false, enabled: false },
  { id: 14, name: 'Gateway 14', ip: '192.168.0.14', interferer: false, enabled: false },
  { id: 15, name: 'Gateway 15', ip: '192.168.0.15', interferer: true, enabled: false },
  ];

  customInputEnabled: boolean = false;
  customInput: string = "";

  // device
  deviceModes: string[] = [];
  deviceTxPowers: string[] = [];
  deviceChannels: string[] = [];
  deviceInventoryTypes: string[] = [];
  deviceSearchTargets: string[] = [];
  deviceSessions: string[] = [];
  deviceQAlgos: string[] = [];
  deviceRXFilterControls: string[] = [];
  deviceBeamConfigurations: string[] = [];
  deviceCaptureDurations: string[] = [];
  deviceTagReports: string[] = [];

  // dropdown options
  modes = ['Mode A', 'Mode B', 'Mode C'];
  txPowers = ['10.0dBm', '20.0dBm', '30.0dBm'];
  channels = ['EU1', 'EU2', 'JP', 'Hopping'];
  inventoryTypes = [
    'EPC: {SCC_CR: 3, SCC_PROTECTION: 2, SCC_ID: 3, SCC_CODE: 1}', 
    'SRC: {SCC_CR: 2, SCC_PROTECTION: 2, SCC_ID: 0, SCC_CODE: 1}',
    'ID16: {SCC_CR: 1, SCC_PROTECTION: 2, SCC_ID: 0, SCC_CODE: 1}',
    'ID32: {SCC_CR: 0, SCC_PROTECTION: 2, SCC_ID: 0, SCC_CODE: 1}',
    'FULL: {SCC_CR: 2, SCC_PROTECTION: 2, SCC_ID: 3, SCC_CODE: 1}',
  ];
  searchTargets = ['inventory=6'];
  sessions = ['session=2'];
  qAlgos = ['AcquireModeConfig=0, AcquireTrackModeConfig=0, AcquireTerminateModeConfig=0'];
  rxFilterControls = ['Legacy'];
  beamConfigurations = ['8, 3, 4, 5'];
  captureDurations = null;
  tagReports = ['Cycle Time', 'Read Rate', 'True Positive'];


  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authenticationService: AuthenticationService,
    private executorService: ExecutorService,
    private fixtureControlListingService: FixtureControlListingService,
    private confirmationService: ConfirmationService,
    private messageService: MessageService,
    private datepipe: DatePipe
  ) {}

  ngOnInit() {
    this.testDetails.is_saved = false;
    this.testDetails.profile_name = '';
    this.testDetails.testOverride = false;
    this.getFixtures();
    this.tokenData = this.authenticationService.decodeJwtToken();
    this.user_id = this.tokenData.identity;
  }

  // new add:
  nextClick() {
    if (!this.selectedFixture || !this.selectedSupportingTest || !this.selectedRegion) {
      this.messageService.add({
        severity: 'warn',
        summary: 'Missing Fields',
        detail: 'Please fill out all fields.'
      });
      return;
    }
    this.activeIndex++;
  }

  backClick() {
    this.activeIndex--;
  }

  onGatewayContinue() {
    // all rows have enabled set (true/false), so just proceed.
    this.activeIndex++; 
  }

  onGatewayConfigContinue() {
    if (
      this.deviceModes.length &&
      this.deviceTxPowers.length &&
      this.deviceChannels.length
    ) {
      this.activeIndex++;
    } else {
      this.messageService.add({
        severity: 'warn',
        summary: 'Missing Fields',
        detail: 'Please fill out all fields.'
      });
    }
  }

  // static
  readers = Array.from({ length: 30 }, (_, i) => ({
    region: this.regions[i % this.regions.length],
    name: `R80${i + 1}`,
    ip: ''
  }));

  // operation configuration sections
  gatewayConfigRow1 = Array.from({ length: 1 }, (_, i) => ({
    expanded: false
  }));

  toggleCollapseGatewayConfigRow1(index: number) {
    this.gatewayConfigRow1[index].expanded = !this.gatewayConfigRow1[index].expanded;
  }

  gatewayConfigRow2 = Array.from({ length: 1 }, (_, i) => ({
    expanded: false
  }));

  toggleCollapseGatewayConfigRow2(index: number) {
    this.gatewayConfigRow2[index].expanded = !this.gatewayConfigRow2[index].expanded;
  }

  gatewayConfigRow3 = Array.from({ length: 1 }, (_, i) => ({
    expanded: false
  }));

  toggleCollapseGatewayConfigRow3(index: number) {
    this.gatewayConfigRow3[index].expanded = !this.gatewayConfigRow3[index].expanded;
  }






  // ORIGINAL BELOW
  getFixtures() {
    this.showFixtureList = false;
    this.loading = true;
    this.executorService
      .getFixtureList()
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
          this.fixtureList = <any[]>data.data;
          console.log(this.fixtureList)
          this.initializeForm(0);
          this.loading = false;
        },
        error: () => {
          this.loading = false;
          this.handleError('Error loading data!');
        },
      });
  }
  initializeForm(index: number) {
    switch (index) {
      case 0: {
        this.fixtureForm = new FormGroup({
          fixtureId: new FormControl(this.testDetails.fixtureId, [Validators.required]),
          supportedTestId: new FormControl(this.testDetails.supportedTestId),
          readerId: new FormControl(this.testDetails.readerId),
          regionId: new FormControl(this.testDetails.regionId),
        });
        this.showFixtureList = true;
        if (this.fixtureList.length === 1 && this.fixtureList[0]?.items?.length === 1) {
          this.selectedFixtureId = this.fixtureList[0]?.items[0]?.key;
        } else {
          const items = this.getDropdownValues(this.fixtureList);
          this.assignDropdownValues('selectedFixtureId', items);
        }
        break;
      }
      case 1: {
        this.channelForm = new FormGroup({
          rfModeId: new FormControl(this.testDetails.rfModeId, [Validators.required]),
          channelId: new FormControl(this.testDetails.channelId, [Validators.required]),
          powerId: new FormControl(this.testDetails.powerId, [Validators.required]),
          testOverride: new FormControl(this.testDetails.testOverride),
          testSave: new FormControl(this.testDetails.is_saved),
        });
        if (this.testDetails.is_saved === true) {
          this.channelForm.addControl(
            'profileName',
            new FormControl(this.testDetails.profile_name, [
              Validators.required,
              Validators.pattern(/^(\s+\S+\s*)*(?!\s).*$/),
            ])
          );
        }
        if (this.rfModeList.length === 1 && this.rfModeList[0]?.items?.length === 1) {
          this.selectedRfModeId = [this.rfModeList[0]?.items[0]?.key];
        } else {
          const items = this.getDropdownValues(this.rfModeList);
          this.assignDropdownValues('selectedRfModeId', items);
        }
        if (this.channelList.length === 1 && this.channelList[0]?.items?.length === 1) {
          this.selectedChannelId = [this.channelList[0]?.items[0]?.key];
        } else {
          const items = this.getDropdownValues(this.channelList);
          this.assignDropdownValues('selectedChannelId', items);
        }
        if (this.powerList.length === 1 && this.powerList[0]?.items?.length === 1) {
          this.selectedPowerId = [this.powerList[0]?.items[0]?.key];
        } else {
          const items = this.getDropdownValues(this.powerList);
          this.assignDropdownValues('selectedPowerId', items);
        }
        if (this.isBERTest()) {
          this.channelForm.addControl(
            'blfId',
            new FormControl(this.testDetails.blfId, [Validators.required])
          );
          this.channelForm.addControl(
            'timesId',
            new FormControl(this.testDetails.timesId, [Validators.required])
          );
        }
        this.channelForm.addControl('rfrLogLevelId', new FormControl(this.testDetails.rfrLogLevel));
        this.testDefaultList.forEach((item: any) => {
          this.channelForm.addControl(
            item.key,
            new FormControl({value: item.value, disabled: true})
          );
        });
        if (this.timesList?.length === 1 && this.timesList[0]?.items?.length === 1) {
          this.selectedTimesId = [this.timesList[0]?.items[0]?.key];
        } else {
          const items = this.getDropdownValues(this.timesList);
          this.assignDropdownValues('selectedTimesId', items);
        }
        if (this.blfList?.length === 1 && this.blfList[0]?.items?.length === 1) {
          this.selectedBlfId = [this.blfList[0]?.items[0]?.key];
        } else {
          const items = this.getDropdownValues(this.blfList);
          this.assignDropdownValues('selectedBlfId', items);
        }
        if (this.versionList.length === 1 && this.versionList[0]?.items?.length === 1) {
          this.selectedVersionId = this.versionList[0]?.items[0]?.key;
        } else {
          const items = this.getDropdownValues(this.versionList);
          this.assignDropdownValues('selectedVersionId', items);
        }
        if (this.rfrLogLevelList.length === 1) {
          this.selectedrfrLogLevelId = this.rfrLogLevelList[0]?.key;
        } else {
          const items = this.getDropdownValues(this.rfrLogLevelList);
          this.assignDropdownValues('selectedrfrLogLevelId', items);
        }
        break;
      }
      case 2: {
        this.runNameForm = new FormGroup({
          runName: new FormControl(this.testDetails.runName, [
            Validators.required,
            Validators.pattern(/^(\s+\S+\s*)*(?!\s).*$/),
          ]),
          runComment: new FormControl(this.testDetails.runComment, []),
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
        break;
      }
      case 3: {
        this.reservationForm = this.fb.group({
          autoReserve: new FormControl(this.testDetails.autoReserve),
        });
        break;
      }
    }
  }
  nextPage() {
    switch (this.activeIndex) {
      case 0:
        this.testDetails.regionId = this.fixtureForm.controls['regionId'].value;
        if (this.testDetails.regionId) {
          this.testDetails.regionName = this.regionList.find(
            (x: any) => x.key == this.testDetails.regionId
          ).label;
          const GetRFModes = this.executorService.getRFModes(
            this.testDetails.supportedTestId,
            this.testDetails.readerId,
            this.testDetails.regionId,
            this.testDetails.fixtureId
          );
          const GetChannels = this.executorService.getChannels(
            this.testDetails.supportedTestId,
            this.testDetails.readerId,
            this.testDetails.regionId,
            this.testDetails.fixtureId
          );
          const GetPowerList = this.executorService.getPowers(
            this.testDetails.supportedTestId,
            this.testDetails.readerId,
            this.testDetails.regionId,
            this.testDetails.fixtureId
          );
          this.loading = true;
          const testType = (this.testDetails.supportedTestId || '').split('.')[0];
          const GetTimesList = this.executorService.getTimes(
            this.testDetails.supportedTestId,
            this.testDetails.readerId,
            this.testDetails.regionId,
            this.testDetails.fixtureId
          );
          const GetBLFList = this.executorService.getBLF(
            this.testDetails.supportedTestId,
            this.testDetails.readerId,
            this.testDetails.regionId,
            this.testDetails.fixtureId
          );
          const GetDefaultList = this.executorService.getTestDefualt(testType);
          forkJoin([
            GetRFModes,
            GetChannels,
            GetPowerList,
            GetTimesList,
            GetBLFList,
            GetDefaultList,
          ]).subscribe({
            next: (data) => {
              this.rfModeList = this.executorService.isEmpty(data[0]);
              this.channelList = this.executorService.isEmpty(data[1]);
              this.powerList = this.executorService.isEmpty(data[2]);
              this.timesList = this.executorService.isEmpty(data[3]);
              this.blfList = this.executorService.isEmpty(data[4]);
              this.rfrLogLevelList = [
                {
                  'key': 'INFO',
                },
                {
                  'key': 'DEBUG',
                },
              ];
              this.testDefaultList = data[5];
            },
            error: () => {
              this.loading = false;
              this.handleError('Error loading data!');
            },
            complete: () => {
              this.loading = false;
              this.initializeForm(1);
              this.activeIndex++;
            },
          });
        }
        break;
      case 1: {
        this.testDetails.rfModeId = this.channelForm.controls['rfModeId'].value;
        this.testDetails.channelId = this.channelForm.controls['channelId'].value;
        this.testDetails.powerId = this.channelForm.controls['powerId'].value;
        this.testDetails.rfModeName = this.getSelectedNames(
          this.testDetails.rfModeId,
          this.rfModeList
        );
        this.testDetails.channelName = this.getSelectedNames(
          this.testDetails.channelId,
          this.channelList
        );
        this.testDetails.powerName = this.getSelectedNames(
          this.testDetails.powerId,
          this.powerList
        );
        const test_overrides = this.executorService.formatTestOverrides(
          this.channelForm,
          this.testDefaultList
        );
        this.testRawdata.test_overrides_raw_data = test_overrides;
        this.testDetails.debug_mode = this.channelForm.controls['testOverride'].value;
        this.testDetails.testOverride = this.channelForm.controls['testOverride'].value;
        if (this.testDetails.is_saved) {
          this.testDetails.profile_name = this.channelForm.controls['profileName'].value;
        }
        if (this.testDetails.debug_mode) {
          this.testDetails.rfrLogLevel = this.channelForm.controls['rfrLogLevelId'].value;
        } else {
          this.testDetails.rfrLogLevel = this.rfrLogLevelList[0].key;
        }
        this.testDetails.autoReserve = true;
        this.reservationValid = true;
        this.futureReservation = true;
        this.viewCalendar = true;
        this.visible = false;
        this.showCalendar = false;
        if (this.isBERTest()) {
          this.testDetails.timesId = this.channelForm.controls['timesId'].value;
          this.testDetails.blfId = this.channelForm.controls['blfId'].value;
          this.testDetails.timesName = this.getSelectedNames(
            this.testDetails.timesId,
            this.timesList
          );
          this.testDetails.blfName = this.getSelectedNames(this.testDetails.blfId, this.blfList);
        }
        this.testDetails.versionName = this.getSelectedNames(
          this.testDetails.versionId,
          this.versionList
        );
        this.loading = true;
        this.loadingRunName = true;
        this.fixtureControlListingService
          .getFutureReservationList(
            this.first + 1,
            this.rows,
            this.user_id,
            this.testDetails.fixtureId
          )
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
              this.initializeForm(2);
              this.activeIndex++;
              // this.loading = false;
            },
            error: (error: any) => {
              // this.loading = false;
              this.handleError('Error loading data!');
            },
          });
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
        this.executorService
          .getRunName(data)
          .pipe(take(1))
          .subscribe({
            next: (data: any) => {
              this.runNameForm.controls['runName'].setValue(data.test_run_name);
              this.loadingRunName = false;
              this.loading = false;
            },
            error: () => {
              this.loadingRunName = false;
              this.loading = false;
              this.handleError('Error loading data!');
            },
          });
        break;
      }
      case 2:
        this.testDetails.runName = this.runNameForm.controls['runName'].value;
        this.testDetails.runComment = this.runNameForm.controls['runComment'].value;
        this.loading = false;
        this.initializeForm(3);
        this.activeIndex++;

        break;
    }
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
  prevPage() {
    this.activeIndex--;
    this.initializeForm(this.activeIndex);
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
  onTimesChange() {
    this.testDetails.timesId = this.channelForm.controls['timesId'].value;
  }
  onBlfChange() {
    this.testDetails.blfId = this.channelForm.controls['blfId'].value;
  }
  onVersionChange() {
    this.testDetails.versionId = this.channelForm.controls['versionId'].value;
  }
  onTestOverrideChange(event: any) {
    if (event.checked) {
      this.confirmationService.confirm({
        message:
          'Selections made here will override test defaults -- don’t enable except for special debugging runs.' +
          'Pass / Fail testing is potentially meaningless in debug mode.' +
          'Do you want to continue with changes ?',
        header: 'Test Override Confirmation',
        acceptLabel: 'Continue',
        rejectLabel: 'Discard',
        icon: 'pi pi-info-circle',
        accept: () => {
          this.testDefaultList.forEach((item: any) => {
            // this.channelForm.controls[item.key].enable();
            this.channelForm.controls[item.key].disable();
          });
          this.channelForm.updateValueAndValidity();
        },
        reject: () => {
          this.testDefaultList.forEach((item: any) => {
            this.channelForm.controls[item.key].reset(item.value);
            this.channelForm.controls[item.key].disable();
          });
          this.channelForm.updateValueAndValidity();
          this.channelForm.controls['testOverride'].setValue(false);
        },
      });
    } else {
      let changeDetection = false;
      this.testDefaultList.forEach((item: any) => {
        if (this.channelForm.controls[item.key].dirty) changeDetection = true;
      });
      if (changeDetection) {
        this.confirmationService.confirm({
          message: 'Do you want to discard the changes?',
          header: 'Discard Confirmation',
          icon: 'pi pi-info-circle',
          acceptLabel: 'Yes',
          rejectLabel: 'No',
          accept: () => {
            this.testDefaultList.forEach((item: any) => {
              this.channelForm.controls[item.key].reset(item.value);
              this.channelForm.controls[item.key].disable();
            });
            this.channelForm.updateValueAndValidity();
            this.channelForm.controls['testOverride'].setValue(false);
          },
          reject: () => {
            this.channelForm.controls['testOverride'].setValue(true);
          },
        });
      } else {
        this.testDefaultList.forEach((item: any) => {
          this.channelForm.controls[item.key].disable();
        });
      }
    }
  }
  onTestSaveChange(event: any) {
    if (event.checked) {
      this.testDetails.is_saved = true;
      this.channelForm.addControl(
        'profileName',
        new FormControl(this.testDetails.profile_name, [
          Validators.required,
          Validators.pattern(/^(\s+\S+\s*)*(?!\s).*$/),
        ])
      );
      this.channelForm.controls['profileName'].valueChanges
        .pipe(
          debounceTime(500),
          distinctUntilChanged(),
          switchMap((profileName: string) => {
            return this.executorService.validateProfileName({
              profile_name: profileName,
            });
          })
        )
        .subscribe((value: any) => {
          if (value.message) {
            this.validProfileName = false;
            this.validProfileNameMsg = value.message;
          } else if (!value.message) {
            this.validProfileName = value.is_valid;
            this.validProfileNameMsg = 'Profile name already exists!';
          } else {
            this.validProfileNameMsg = '';
          }
        });
      this.channelForm.updateValueAndValidity();
    } else {
      this.testDetails.is_saved = false;
      this.testDetails.profile_name = '';
      this.channelForm.removeControl('profileName');
      this.channelForm.updateValueAndValidity();
    }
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
    const test_overrides = this.executorService.formatTestOverrides(
      this.channelForm,
      this.testDefaultList
    );
    test_overrides.push({
      key: 'RFR_LOG_LEVEL',
      value: this.testDetails.rfrLogLevel,
      label: 'Log Level',
    });
    this.testDetails.autoReserve = this.reservationForm.controls['autoReserve'].value;
    if (this.testDetails.autoReserve) {
      this.testDetails.reservationId = null;
    } else {
      this.testDetails.reservationId = this.selectedReservation.id;
    }
    this.loading = true;
    this.executorService
      .createRun(this.testDetails, test_overrides)
      .pipe(take(1))
      .subscribe({
        next: (res) => {
          this.loading = false;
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
  getSelectedNames(Ids: any, list: any) {
    if (!Ids || !Ids.length) return '';
    const arr: string[] = [];
    list.forEach((el: any) => {
      el.items.forEach((item: any) => {
        if (Ids.includes(item.key)) {
          arr.push(item.label);
        }
      });
    });
    return arr.join();
  }
  isBERTest() {
    return this.testDetails.supportedTestId?.split('.')[0] === 'BER';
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
    this.fixture_id = this.fixtureForm.controls['fixtureId'].value;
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
  resetFields() {
    this.testDetails.blfId = '';
    this.testDetails.blfName = '';
    this.testDetails.channelId = '';
    this.testDetails.channelName = '';
    this.testDetails.powerId = '';
    this.testDetails.powerName = '';
    this.testDetails.versionId = '';
    this.testDetails.versionName = '';
    this.testDetails.timesId = '';
    this.testDetails.timesName = '';
    this.testDetails.rfModeId = '';
    this.testDetails.rfModeName = '';
    this.testDetails.runName = '';
  }
  resetSupportedTestFields() {
    this.selectedSupportedTestId = '';
    this.selectedReaderId = '';
    this.selectedRegionId = '';
  }
  resetReaderFields() {
    this.selectedReaderId = '';
    this.selectedRegionId = '';
  }
  resetRegionFields() {
    this.selectedRegionId = '';
  }
  getSupportedTestList() {
    this.testDetails.fixtureId = this.fixtureForm.controls['fixtureId'].value;
        if (this.testDetails.fixtureId) {
          this.testDetails.fixtureName = this.fixtureList
            .find((x: any) => x.items.find((e: any) => e.key == this.testDetails.fixtureId))
            .items.find((e: any) => e.key == this.testDetails.fixtureId).label;
          this.loading = true;
          this.executorService
            .getSupportedTest(this.testDetails.fixtureId)
            .pipe(take(1))
            .subscribe({
              next: (data: any) => {
                this.supportedTestList = data;
                this.supportedTestList.forEach((el: any) => {
                  el.items.forEach((item: any) => {
                    item.label = item.key.split('.')[0] + ' ' + item.label;
                  });
                });
                if (this.supportedTestList.length === 1 && this.supportedTestList[0]?.items?.length === 1) {
                  this.selectedSupportedTestId = this.supportedTestList[0]?.items[0]?.key;
                } else {
                  const items = this.getDropdownValues(this.supportedTestList);
                  this.assignDropdownValues('selectedSupportedTestId', items);
                }
                this.loading = false;
              },
              error: () => {
                this.loading = false;
                this.handleError('Error loading data!');
              },
            });
        }
  }
  getReaderList() {
    this.testDetails.supportedTestId = this.fixtureForm.controls['supportedTestId'].value;
        if (this.testDetails.supportedTestId) {
          this.testDetails.supportedTestName = this.supportedTestList
            .find((x: any) => x.items.find((e: any) => e.key == this.testDetails.supportedTestId))
            .items.find((e: any) => e.key == this.testDetails.supportedTestId).label;
          this.testDetails.supportedTestGroup = this.supportedTestList.find((x: any) =>
            x.items.find((e: any) => e.key == this.testDetails.supportedTestId)
          ).value;
          this.loading = true;
          this.executorService
            .getReader(this.testDetails.supportedTestId, this.testDetails.fixtureId)
            .pipe(take(1))
            .subscribe({
              next: (data: any) => {
                this.readerList = data;
                if (this.readerList.length === 1 && this.readerList[0]?.items?.length === 1) {
                  this.selectedReaderId = this.readerList[0]?.items[0]?.key;
                } else {
                  const items = this.getDropdownValues(this.readerList);
                  this.assignDropdownValues('selectedReaderId', items);
                }
                this.loading = false;
              },
              error: () => {
                this.loading = false;
                this.handleError('Error loading data!');
              },
            });
        }
  }
  getRegionList() {
    this.testDetails.readerId = this.fixtureForm.controls['readerId'].value;
        if (this.testDetails.readerId) {
          this.testDetails.readerName = this.readerList
            .find((x: any) => x.items.find((e: any) => e.key == this.testDetails.readerId))
            .items.find((e: any) => e.key == this.testDetails.readerId).label;
          // this.testDetails.readerGroup = this.readerList
          //     .find((x: any) => x.items.find((e: any) => e.key == this.testDetails.readerId)).value;
          this.loading = true;
          this.executorService
            .getRegion(
              this.testDetails.supportedTestId,
              this.testDetails.readerId,
              this.testDetails.fixtureId
            )
            .pipe(take(1))
            .subscribe({
              next: (data: any) => {
                this.regionList = data[0].items;
                if (this.regionList.length === 1) {
                  this.selectedRegionId = this.regionList[0]?.key;
                } else {
                  const items = this.getDropdownValues(this.regionList);
                  this.assignDropdownValues('selectedRegionId', items);
                }
                this.loading = false;
              },
              error: () => {
                this.loading = false;
                this.handleError('Error loading data!');
              },
            });
        }
  }

  assignDropdownValues(key: any, items: any = []) {
    // eslint-disable-next-line @typescript-eslint/no-this-alias
    const _this: any = this;
    const value = _this[key];
    if (value) {
      const previousSelectedValue = Array.isArray(value) ? value : [value];
      const hasPreviousValue = (items || []).some((value: any) =>
        previousSelectedValue.includes(value)
      );
      if (hasPreviousValue && previousSelectedValue.length > 0) {
        _this[key] = value;
      } else {
        if (
          key === 'selectedRfModeId' ||
          key === 'selectedChannelId' ||
          key === 'selectedPowerId' ||
          key === 'selectedTimesId' ||
          key === 'selectedBlfId'
        ) {
          _this[key] = items;
        } else {
          _this[key] = items[0];
        }
      }
    } else {
      if (
        key === 'selectedRfModeId' ||
        key === 'selectedChannelId' ||
        key === 'selectedPowerId' ||
        key === 'selectedTimesId' ||
        key === 'selectedBlfId'
      ) {
        _this[key] = items;
      } else {
        _this[key] = items[0];
      }
    }
  }

  getDropdownValues(values: any = []) {
    const inputArray = Array.isArray(values) ? values : [values];
    return inputArray.reduce((prev: any, curr: any) => {
      if (curr?.items) {
        prev.push(...(curr?.items || []).map((item: any) => item.key));
      } else if (curr && curr.key) {
        prev.push(curr.key);
      }
      return prev;
    }, []);
  }
}
