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
  selector: 'taf-test-add',
  templateUrl: './test-add.component.html',
  styleUrls: ['./test-add.component.css'],
  providers: [ConfirmationService, MessageService, DatePipe],
})
export class TestAddComponent implements OnInit {
  pageTitleExecutor = 'TAF test executor';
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
  rows = 10;
  first = 0;
  reservationList: ReservationModel[] = [];
  myTotalRecords = 0;
  otherTotalRecords = 0;
  user_id = 0;
  selectedReservation: any = null;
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
  validJsonComment = true;
  customInputEnabled = false;
  readerConfigCollapsed = false;
  inventoriesCollapsed = false;
  qAlgoCollapsed = false;
  dataCaptureCollapsed = false;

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

  inventoryTypes = [
    { label: 'EPC: {SCC_CR: 3, SCC_PROTECTION: 2, SCC_ID: 3, SCC_CODE: 1}', value: 'EPC: {SCC_CR: 3, SCC_PROTECTION: 2, SCC_ID: 3, SCC_CODE: 1}' },
    { label: 'SRC: {SCC_CR: 2, SCC_PROTECTION: 2, SCC_ID: 0, SCC_CODE: 1}', value: 'SRC: {SCC_CR: 2, SCC_PROTECTION: 2, SCC_ID: 0, SCC_CODE: 1}' },
    { label: 'ID16: {SCC_CR: 1, SCC_PROTECTION: 2, SCC_ID: 0, SCC_CODE: 1}', value: 'ID16: {SCC_CR: 1, SCC_PROTECTION: 2, SCC_ID: 0, SCC_CODE: 1}' },
    { label: 'ID32: {SCC_CR: 0, SCC_PROTECTION: 2, SCC_ID: 0, SCC_CODE: 1}', value: 'ID32: {SCC_CR: 0, SCC_PROTECTION: 2, SCC_ID: 0, SCC_CODE: 1}' },
    { label: 'FULL: {SCC_CR: 2, SCC_PROTECTION: 2, SCC_ID: 3, SCC_CODE: 1}', value: 'FULL: {SCC_CR: 2, SCC_PROTECTION: 2, SCC_ID: 3, SCC_CODE: 1}' },
  ];
  searchTargets = [{ label: 'inventory=6', value: 'inventory=6' }];
  sessions = [{ label: 'session=2', value: 'session=2' }];
  qAlgos = [{ label: 'AcquireModeConfig=0, AcquireTrackModeConfig=0, AcquireTerminateModeConfig=0', value: 'AcquireModeConfig=0, AcquireTrackModeConfig=0, AcquireTerminateModeConfig=0' }];
  rxFilterControls = [{ label: 'Legacy', value: 'Legacy' }];
  beamConfigurations = [{ label: '8, 3, 4, 5', value: '8, 3, 4, 5' }];
  tagReports = [
    { label: 'Cycle Time', value: 'Cycle Time' },
    { label: 'Read Rate', value: 'Read Rate' },
    { label: 'True Positive', value: 'True Positive' }
  ];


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
    this.getFixtures();
    this.tokenData = this.authenticationService.decodeJwtToken();
    this.user_id = this.tokenData.identity;
  }
  getFixtures() {
    this.showFixtureList = false;
    this.loading = true;
    this.executorService
      .getFixtureList()
      .pipe(take(1))
      .subscribe({
        next: (data: any) => {
          this.fixtureList = <any[]>data.data;
          console.log('fixtureList', this.fixtureList);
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
        // Get previously selected gateway IDs from testDetails if available
        const previouslySelectedGatewayIds = this.testDetails.gateWayId || [];
        
        this.fixtureForm = new FormGroup({
          fixtureId: new FormControl(this.testDetails.fixtureId, [Validators.required]),
          supportedTestId: new FormControl(this.testDetails.supportedTestId),
          readerId: new FormControl(this.testDetails.readerId),
          regionId: new FormControl(this.testDetails.regionId),
          selectedGatewayIds: new FormControl(previouslySelectedGatewayIds, [Validators.required]),
        });
        this.showFixtureList = true;
        if (this.fixtureList.length === 1) {
          this.selectedFixtureId = this.fixtureList[0].id;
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
          testSave: new FormControl(this.testDetails.is_saved),
          customInputEnabled: new FormControl(this.testDetails.customInputEnabled || this.customInputEnabled),
        });
        // Sync customInputEnabled with testDetails
        if (this.testDetails.customInputEnabled !== undefined) {
          this.customInputEnabled = this.testDetails.customInputEnabled;
        }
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
        this.channelForm.addControl('runComment', new FormControl(this.testDetails.runComment, [this.jsonValidator]));
        this.channelForm.addControl('inventoryTypes', new FormControl(this.testDetails.inventoryTypes || []));
        this.channelForm.addControl('searchTargets', new FormControl(this.testDetails.searchTargets || []));
        this.channelForm.addControl('sessions', new FormControl(this.testDetails.sessions || []));
        this.channelForm.addControl('qAlgos', new FormControl(this.testDetails.qAlgos || []));
        this.channelForm.addControl('rxFilterControls', new FormControl(this.testDetails.rxFilterControls || []));
        this.channelForm.addControl('beamConfigurations', new FormControl(this.testDetails.beamConfigurations || []));
        this.channelForm.addControl('captureDurations', new FormControl(this.testDetails.captureDurations || null));
        this.channelForm.addControl('tagReports', new FormControl(this.testDetails.tagReports || []));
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
        // Capture selected gateway IDs
        const selectedGatewayIds = this.fixtureForm.controls['selectedGatewayIds'].value;
        if (selectedGatewayIds && selectedGatewayIds.length > 0) {
          // Store the selected gateways information
          const selectedGateways = this.gateways.filter(gateway => selectedGatewayIds.includes(gateway.id));
          if (selectedGateways.length > 0) {
            // Store gateway IDs as array and names as string in testDetails
            this.testDetails.gateWayId = selectedGatewayIds;
            this.testDetails.gateWayName = selectedGateways.map(gateway => gateway.name).join(', ');
            console.log('Selected Gateways:', selectedGateways);
          }
        }
        if (this.testDetails.regionId) {
          this.testDetails.regionName = this.regionList.find(
            (x: any) => x.id == this.testDetails.regionId
          ).name;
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
          forkJoin([
            GetRFModes,
            GetChannels,
            GetPowerList,
            GetTimesList,
            GetBLFList,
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
        this.testDetails.rfrLogLevel = this.rfrLogLevelList[0].key;
        this.testDetails.runComment = this.channelForm.controls['runComment'].value;
        this.testDetails.inventoryTypes = this.channelForm.controls['inventoryTypes'].value;
        this.testDetails.inventoryTypesName = (this.testDetails.inventoryTypes || []).join(', ');
        this.testDetails.searchTargets = this.channelForm.controls['searchTargets'].value;
        this.testDetails.searchTargetsName = (this.testDetails.searchTargets || []).join(', ');
        this.testDetails.sessions = this.channelForm.controls['sessions'].value;
        this.testDetails.sessionsName = (this.testDetails.sessions || []).join(', ');
        this.testDetails.qAlgos = this.channelForm.controls['qAlgos'].value;
        this.testDetails.qAlgosName = (this.testDetails.qAlgos || []).join(', ');
        this.testDetails.rxFilterControls = this.channelForm.controls['rxFilterControls'].value;
        this.testDetails.rxFilterControlsName = (this.testDetails.rxFilterControls || []).join(', ');
        this.testDetails.beamConfigurations = this.channelForm.controls['beamConfigurations'].value;
        this.testDetails.beamConfigurationsName = (this.testDetails.beamConfigurations || []).join(', ');
        this.testDetails.captureDurations = this.channelForm.controls['captureDurations'].value;
        this.testDetails.tagReports = this.channelForm.controls['tagReports'].value;
        this.testDetails.tagReportsName = (this.testDetails.tagReports || []).join(', ');
        if (this.testDetails.is_saved) {
          this.testDetails.profile_name = this.channelForm.controls['profileName'].value;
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
    console.log('timesId', this.testDetails.timesId);
  }
  onBlfChange() {
    this.testDetails.blfId = this.channelForm.controls['blfId'].value;
  }
  onVersionChange() {
    this.testDetails.versionId = this.channelForm.controls['versionId'].value;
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
    const test_overrides: any[] = [];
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
            this.router.navigate(['taf/test_run/', this.testDetails.runName]);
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
    // Don't reset gateway selections when resetting other fields
  }
  resetSupportedTestFields() {
    this.selectedSupportedTestId = '';
    this.selectedReaderId = '';
    this.selectedRegionId = '';
    // Reset gateway selections when changing supported test
    this.resetGatewayFields();
  }
  resetReaderFields() {
    this.selectedReaderId = '';
    this.selectedRegionId = '';
    // Reset gateway selections when changing reader
    this.resetGatewayFields();
  }
  resetRegionFields() {
    this.selectedRegionId = '';
    // Reset gateway selections when changing region
    this.resetGatewayFields();
  }
  resetGatewayFields() {
    this.testDetails.gateWayId = [];
    this.testDetails.gateWayName = '';
    if (this.fixtureForm) {
      this.fixtureForm.get('selectedGatewayIds')?.setValue([]);
    }
  }
  getSupportedTestList() {
    console.log('getSupportedTestList called');
    this.testDetails.fixtureId = this.fixtureForm.controls['fixtureId'].value;
    console.log('Selected fixtureId:', this.testDetails.fixtureId);
        if (this.testDetails.fixtureId) {
          const fixture = this.fixtureList.find((x: any) => x.id == this.testDetails.fixtureId);
          this.testDetails.fixtureName = fixture.label;
          this.loading = true;
          this.supportedTestList = fixture.test_types || [];
          console.log('supportedTestList', this.supportedTestList);
          if (this.supportedTestList.length === 1) {
            console.log('Only one supported test available:', this.supportedTestList[0]?.id);
            this.selectedSupportedTestId = this.supportedTestList[0]?.id;
            console.log('Auto-selected supportedTestId:', this.selectedSupportedTestId);
            this.fixtureForm.controls['supportedTestId'].setValue(this.selectedSupportedTestId);
          } else {
            const items = this.getDropdownValues(this.supportedTestList);
            this.assignDropdownValues('selectedSupportedTestId', items);
          }
          this.loading = false;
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
    console.log('getRegionList called');
    this.testDetails.fixtureId = this.fixtureForm.controls['fixtureId'].value;
        if (this.testDetails.fixtureId) {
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
                console.log('Region data:', data);
                this.regionList = data.data || [];
                if (this.regionList.length === 1) {
                  this.selectedRegionId = this.regionList[0]?.id;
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
    console.log(`Assigning value for ${key}:`, value);
    console.log(`Available items for ${key}:`, items);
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
    console.log('getDropdownValues called with:', values);
    const inputArray = Array.isArray(values) ? values : [values];
    return inputArray.reduce((prev: any, curr: any) => {
      if (curr?.items) {
        prev.push(...(curr?.items || []).map((item: any) => item.id));
      } else if (curr && curr.id) {
        prev.push(curr.id);
      }
      return prev;
    }, []);
  }

  // Method to get selected gateway IDs from form
  getSelectedGatewayIds(): number[] {
    return this.fixtureForm?.controls['selectedGatewayIds']?.value || [];
  }

  // Method to get selected gateway objects
  getSelectedGateways(): any[] {
    const selectedIds = this.getSelectedGatewayIds();
    return selectedIds.length > 0 ? this.gateways.filter(gateway => selectedIds.includes(gateway.id)) : [];
  }

  // Method to handle checkbox selection
  onGatewayCheckboxChange(gatewayId: number, checked: boolean): void {
    const selectedIds = this.getSelectedGatewayIds();
    if (checked) {
      // Add gateway ID if not already selected
      if (!selectedIds.includes(gatewayId)) {
        selectedIds.push(gatewayId);
      }
    } else {
      // Remove gateway ID if unchecked
      const index = selectedIds.indexOf(gatewayId);
      if (index > -1) {
        selectedIds.splice(index, 1);
      }
    }
    this.fixtureForm.controls['selectedGatewayIds'].setValue([...selectedIds]);
  }

  // Method to handle checkbox change events
  onGatewayCheckboxChangeEvent(gatewayId: number, event: Event): void {
    const target = event.target as HTMLInputElement;
    this.onGatewayCheckboxChange(gatewayId, target.checked);
  }

  // Method to check if a gateway is selected
  isGatewaySelected(gatewayId: number): boolean {
    return this.getSelectedGatewayIds().includes(gatewayId);
  }

  // Method to get selected gateway names as a comma-separated string
  getSelectedGatewayNames(): string {
    return this.getSelectedGateways().map(gateway => gateway.name).join(', ');
  }

  // JSON validator function
  jsonValidator = (control: FormControl): { [key: string]: any } | null => {
    if (!control.value) {
      this.validJsonComment = true;
      return null; // Allow empty values
    }
    
    try {
      JSON.parse(control.value);
      this.validJsonComment = true;
      return null; // Valid JSON
    } catch (error) {
      this.validJsonComment = false;
      return { invalidJson: true }; // Invalid JSON
    }
  }

  // Method to format JSON in the textarea
  formatJson(): void {
    const runCommentControl = this.channelForm?.get('runComment');
    if (runCommentControl && runCommentControl.value) {
      try {
        const parsed = JSON.parse(runCommentControl.value);
        const formatted = JSON.stringify(parsed, null, 2);
        runCommentControl.setValue(formatted);
      } catch (error) {
        // Invalid JSON, don't format
      }
    }
  }

  // Method to insert example JSON
  insertExampleJson(): void {
    const exampleJson = {
      "note": "Test run comments",
      "priority": "high",
      "environment": "testing",
      "tags": ["automation", "regression"]
    };
    const runCommentControl = this.channelForm?.get('runComment');
    if (runCommentControl) {
      runCommentControl.setValue(JSON.stringify(exampleJson, null, 2));
    }
  }

  // Method to handle custom input toggle change
  onCustomInputChange(event: any): void {
    this.customInputEnabled = event.checked;
    this.testDetails.customInputEnabled = event.checked; // Update testDetails
    
    // Update form validators based on toggle state
    const rfModeControl = this.channelForm.get('rfModeId');
    const channelControl = this.channelForm.get('channelId');
    const powerControl = this.channelForm.get('powerId');
    const timesControl = this.channelForm.get('timesId');
    const blfControl = this.channelForm.get('blfId');
    
    if (this.customInputEnabled) {
      // When custom input is enabled, remove required validators from other fields
      rfModeControl?.clearValidators();
      channelControl?.clearValidators();
      powerControl?.clearValidators();
      if (timesControl) timesControl.clearValidators();
      if (blfControl) blfControl.clearValidators();
    } else {
      // When custom input is disabled, restore required validators
      rfModeControl?.setValidators([Validators.required]);
      channelControl?.setValidators([Validators.required]);
      powerControl?.setValidators([Validators.required]);
      if (this.isBERTest()) {
        if (timesControl) timesControl.setValidators([Validators.required]);
        if (blfControl) blfControl.setValidators([Validators.required]);
      }
    }
    
    // Update form validation status
    rfModeControl?.updateValueAndValidity();
    channelControl?.updateValueAndValidity();
    powerControl?.updateValueAndValidity();
    if (timesControl) timesControl.updateValueAndValidity();
    if (blfControl) blfControl.updateValueAndValidity();
  }

  // Method to toggle reader configuration collapse state
  toggleReaderConfig(): void {
    this.readerConfigCollapsed = !this.readerConfigCollapsed;
  }

  // Method to toggle inventories collapse state
  toggleInventories(): void {
    this.inventoriesCollapsed = !this.inventoriesCollapsed;
  }

  // Method to toggle Q-Algo collapse state
  toggleQAlgo(): void {
    this.qAlgoCollapsed = !this.qAlgoCollapsed;
  }

  // Method to toggle Data Capture collapse state
  toggleDataCapture(): void {
    this.dataCaptureCollapsed = !this.dataCaptureCollapsed;
  }
}
