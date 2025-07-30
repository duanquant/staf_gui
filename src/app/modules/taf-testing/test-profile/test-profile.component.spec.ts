import {HttpClientTestingModule} from '@angular/common/http/testing';
import {HttpClientModule} from '@angular/common/http';
import {CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import {ComponentFixture, fakeAsync, TestBed, tick} from '@angular/core/testing';
import {FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {throwError} from 'rxjs';
import {RouterTestingModule} from '@angular/router/testing';
import {ConfirmationService} from 'primeng/api';
import {ExecutorService} from 'src/app/core/services/executor.service';
import {of} from 'rxjs/internal/observable/of';
import {TestProfileComponent} from './test-profile.component';
import {DropdownModule} from 'primeng/dropdown';
import {MultiSelectModule} from 'primeng/multiselect';
import {FixtureControlListingService} from 'src/app/core/services/fixture-control-listing.service';
import {DatePipe} from '@angular/common';
import {AuthenticationService} from 'src/app/core/services/authentication.service';

describe('TestProfileComponent', () => {
  let component: TestProfileComponent;
  let fixture: ComponentFixture<TestProfileComponent>;
  let executorService: ExecutorService;
  let fixtureControlListingService: FixtureControlListingService;
  let authenticationService: AuthenticationService;
  let router: Router;
  const datepipe = new DatePipe('en-US');

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TestProfileComponent],
      imports: [
        HttpClientTestingModule,
        FormsModule,
        ReactiveFormsModule,
        RouterTestingModule,
        HttpClientModule,
        DropdownModule,
        MultiSelectModule,
      ],
      providers: [
        ConfirmationService,
        ExecutorService,
        AuthenticationService,
        FixtureControlListingService,
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
    executorService = TestBed.inject(ExecutorService);
    fixtureControlListingService = TestBed.inject(FixtureControlListingService);
    router = TestBed.inject(Router);
    authenticationService = TestBed.inject(AuthenticationService);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TestProfileComponent);
    component = fixture.componentInstance;
    spyOn(authenticationService, 'decodeJwtToken').and.returnValue({identity: 1});
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
    const profile_name = 'Profile Name';
    // component.getProfileDetails(profile_name);
    // component.testDetails.autoReserve = true;
    // component.runNameForm = new FormGroup({
    //   autoReserve: new FormControl('true'),
    // });
    // component.initializeForm();
    // expect(component.runNameForm.controls['autoReserve'].value).toEqual(true);
  });
  it('should call getProfileDetails', fakeAsync((profile_name = 'Profile Name') => {
    const Response = {
      'created_by_id': 1,
      'comments': '',
      'fw_version': 'v1.1.3-d5a9d38d-build_no:2166-yx4-E710',
      'id': '51',
      'test_overrides_raw_data': [
        {
          'key': 'N_BITS_PER_PACKET',
          'value': '128',
          'label': 'Bits per packet',
        },
        {
          'key': 'N_PACKETS',
          'value': '1024',
          'label': 'Packets',
        },
        {
          'key': 'TRIGGER_WITH_DELIMITER',
          'value': 'False',
          'label': 'Trigger tag emulator with delimiter',
        },
        {
          'key': 'SJ_RETURN_LOSS',
          'value': '10.0',
          'label': 'BER Signal Jammer targeted return loss (dBm)',
        },
        {
          'key': 'TAG_EMULATOR_LOSS',
          'value': '7.6',
          'label': 'Loss for BER based tag emulator (dBm)',
        },
        {
          'key': 'BER_TARGETS_1',
          'value': '0.0001',
          'label': 'BER Target Sensitivity #1',
        },
        {
          'key': 'BER_TARGETS_2',
          'value': '0.001',
          'label': 'BER Target Sensitivity #2',
        },
        {
          'key': 'PER_TARGETS_FOR_BER_1',
          'value': '0.1',
          'label': 'PER Target for BER #1',
        },
        {
          'key': 'PER_TARGETS_FOR_BER_2',
          'value': '0.01',
          'label': 'PER Target for BER #2',
        },
        {
          'key': 'PER_TARGETS_1',
          'value': '90',
          'label': 'PER Target #1',
        },
        {
          'key': 'PER_TARGETS_2',
          'value': '99',
          'label': 'PER Target #2',
        },
      ],
      'profile_name': '2022_10_03_PER_cisc_test_R807_FCC_MVP102_Ch25_30',
      'status_id': null,
      'test_type': 'PER.cisc_test',
      'estimated_time': null,
      'reader': 'YukonReaderType.R807',
      'debug_mode': false,
      'task_id': null,
      'completed_captures': null,
      'fixture': 'taf_seattle_lab-1.7-fixture1',
      'total_tests': null,
      'failed_tests': null,
      'test_overrides': [
        {
          'key': 'N_BITS_PER_PACKET',
          'value': '128',
          'label': 'Bits per packet',
        },
        {
          'key': 'N_PACKETS',
          'value': '1024',
          'label': 'Packets',
        },
        {
          'key': 'TRIGGER_WITH_DELIMITER',
          'value': 'False',
          'label': 'Trigger tag emulator with delimiter',
        },
        {
          'key': 'SJ_RETURN_LOSS',
          'value': '10.0',
          'label': 'BER Signal Jammer targeted return loss (dBm)',
        },
        {
          'key': 'TAG_EMULATOR_LOSS',
          'value': '7.6',
          'label': 'Loss for BER based tag emulator (dBm)',
        },
        {
          'key': 'BER_TARGETS',
          'value': ['0.0001', '0.001'],
        },
        {
          'key': 'PER_TARGETS_FOR_BER',
          'value': ['0.1', '0.01'],
        },
        {
          'key': 'PER_TARGETS',
          'value': ['90', '99'],
        },
      ],
      'additional_info': null,
      'completed_tests': null,
      'passed_tests': null,
      'started_at': null,
      'created_at': '2022-10-03T05:55:34.980403',
      'region': 'Region.FCC',
      'finished_at': null,
      'blf_offset': [],
      't1_time': [],
      'channel': ['FCC_Extended_Channel.Ch25'],
      'rf_mode': ['R807_FCC_Mode_v1_2_MVP.MVP_102'],
      'tx_power': [30.0],
      'fixture_name': 'taf seattle lab 1.7 fixture1',
    };
    spyOn(executorService, 'getProfileDetails').and.returnValue(of(Response));
    component.getProfileDetails(profile_name);
    tick(2000);
    const test_type = Response.test_type;
    const reader = Response.reader;
    const region = Response.region;
    expect(component.testDetails.fixtureId).toEqual(Response.fixture);
    expect(component.testDetails.fixtureName).toEqual(Response.fixture_name);
    expect(component.testDetails.supportedTestGroup).toEqual('' + test_type.split('.')[0]);
    expect(component.testDetails.supportedTestId).toEqual(Response.test_type);
    expect(component.testDetails.supportedTestName).toEqual('' + test_type.split('.')[1]);
    expect(component.testDetails.readerId).toEqual(Response.reader);
    expect(component.testDetails.readerName).toEqual('' + reader.split('.')[1]);
    expect(component.testDetails.regionId).toEqual(Response.region);
    expect(component.testDetails.regionName).toEqual('' + region.split('.')[1]);
    expect(component.testDetails.rfModeId).toEqual(Response.rf_mode);
    expect(component.testDetails.rfModeName).toEqual(
      component.getSecondPartArrayJoin(Response.rf_mode)
    );
    expect(component.testDetails.channelId).toEqual(Response.channel);
    expect(component.testDetails.channelName).toEqual(
      component.getSecondPartArrayJoin(Response.channel)
    );
    expect(component.testDetails.powerId).toEqual(Response.tx_power);
    expect(component.testDetails.powerName).toEqual(Response.tx_power);
    expect(component.testDetails.blfId).toEqual(Response.blf_offset);
    expect(component.testDetails.blfName).toEqual(
      component.getSecondPartArrayJoin(Response.blf_offset)
    );
    expect(component.testDetails.timesId).toEqual(Response.t1_time);
    expect(component.testDetails.timesName).toEqual(
      component.getSecondPartArrayJoin(Response.t1_time)
    );
    expect(component.testDetails.versionId).toEqual(Response.fw_version);
    expect(component.testDetails.versionName).toEqual(Response.fw_version);
    expect(component.testDetails.test_overrides).toEqual(Response.test_overrides);
    expect(component.testDetails.test_overrides_raw_data).toEqual(Response.test_overrides_raw_data);
    expect(component.testDetails.testOverride).toEqual(false);
    expect(component.testDetails.debug_mode).toEqual(Response.debug_mode);
    expect(component.testDetails.runName).toEqual('');
    expect(component.testDetails.runComment).toEqual('');
    expect(component.testDetails.is_saved).toEqual(false);
    expect(component.testDetails.profile_name).toEqual('');
    expect(component.readerId).toEqual(Response.reader);
    expect(component.regionId).toEqual(Response.region);
    expect(component.profile_id).toEqual('' + Response.id);
    component.getFutureReservationList();
    tick(2000);
  }));
  it('should call getSecondPartArrayJoin', fakeAsync((
    arr = ['FCC_Extended_Channel.Ch1', 'FCC_Extended_Channel.Ch2']
  ) => {
    const temp: any = [];
    arr.forEach((x: any) => {
      if (x == 'hopping') {
        temp.push('Hopping');
      } else {
        temp.push(x.split('.')[1]);
      }
    });
    component.getSecondPartArrayJoin(arr);
  }));

  it('should call submit', fakeAsync(() => {
    component.loadingSubmit = true;
    // component.testDetails.autoReserve = true;
    component.testDetails.runName = 'run_name';
    component.testDetails.runComment = component.runNameForm.controls['runComment'].value;
    const navigateSpy = spyOn(router, 'navigate');
    spyOn(executorService, 'createRun').and.returnValue(of({id: '1'}));
    component.submit();
    tick(1000);
    expect(executorService.createRun).toHaveBeenCalled();
    // expect(navigateSpy).toHaveBeenCalledWith(['taf/test_run/', 'run_name']);
    executorService.createRun = jasmine
      .createSpy()
      .and.returnValue(throwError(() => new Error('Error')));
    spyOn(component, 'handleError');
    component.submit();
    tick(1000);
    expect(component.handleError).toHaveBeenCalled();
  }));
  it('should call prevPage on button click', () => {
    const button = fixture.debugElement.nativeElement.querySelector('.prevPage');
    const navigateSpy = spyOn(router, 'navigate');
    // button.click();
    component.prevPage();
    // tick(1000);
    expect(navigateSpy).toHaveBeenCalledWith(['staf/test_profile_list']);
  });
  it('should call getRunName and bind a unique name in test name field', fakeAsync(() => {
    component.runNameForm = new FormGroup({
      runName: new FormControl(''),
    });
    spyOn(executorService, 'getRunName').and.returnValue(of({test_run_name: 'test_name1'}));
    component.getRunName();
    expect(component.runNameForm.controls['runName'].value).toEqual('test_name1');
    executorService.getRunName = jasmine
      .createSpy()
      .and.returnValue(throwError(() => new Error('Error')));
    spyOn(component, 'handleError');
    component.getRunName();
    expect(component.handleError).toHaveBeenCalled();
  }));

  it('should call getReaderList', fakeAsync(() => {
    const Response = [
      {
        'id': 'FPGA Based Reader',
        'value': 'FPGA Based Reader',
        'items': [
          {
            'key': 'R700ReaderType.FGX_341',
            'label': 'FGX_341',
          },
          {
            'key': 'R700ReaderType.ETSI_241',
            'label': 'ETSI_241',
          },
        ],
      },
    ];
    spyOn(executorService, 'getReader').and.returnValue(of(Response));
    component.getReaderList();
    expect(component.readerList).toEqual(Response);
    expect(component.loading).toEqual(false);
    executorService.getReader = jasmine
      .createSpy()
      .and.returnValue(throwError(() => new Error('Error')));
    spyOn(component, 'handleError');
    component.getReaderList();
    tick(1000);
    expect(component.handleError).toHaveBeenCalled();
  }));

  it('should call getRegionList', fakeAsync(() => {
    component.readerId = 'R700ReaderType.FGX_341';
    const Response = [
      {
        'id': 'Region',
        'value': 'Region',
        'items': [
          {
            'key': 'Region.FCC',
            'label': 'FCC',
          },
          {
            'key': 'Region.ETSI_865_868',
            'label': 'ETSI_865_868',
          },
          {
            'key': 'Region.ETSI_915_921',
            'label': 'ETSI_915_921',
          },
        ],
      },
    ];
    spyOn(executorService, 'getRegion').and.returnValue(of(Response));
    component.getRegionList();
    expect(component.regionList).toEqual(Response[0].items);
    expect(component.loading).toEqual(false);
    executorService.getRegion = jasmine
      .createSpy()
      .and.returnValue(throwError(() => new Error('Error')));
    spyOn(component, 'handleError');
    component.getRegionList();
    tick(1000);
    expect(component.handleError).toHaveBeenCalled();
  }));

  it('should call getTestSuiteList', fakeAsync(() => {
    component.regionId = 'Region.ETSI_915_921';
    const Response = [
      {
        'id': 9,
        'value': 'test_suit_set_9',
        'items': [
          {
            'key': 'test_suit_9_0',
            'label': 'test_suit_9_0',
          },
          {
            'key': 'test_suit_9_1',
            'label': 'test_suit_9_1',
          },
        ],
      },
    ];
    spyOn(executorService, 'getTestSuiteList').and.returnValue(of(Response));
    component.getTestSuiteList();
    expect(component.testSuiteList).toEqual(Response[0].items);
    expect(component.loading).toEqual(false);
    executorService.getTestSuiteList = jasmine
      .createSpy()
      .and.returnValue(throwError(() => new Error('Error')));
    spyOn(component, 'handleError');
    component.getTestSuiteList();
    tick(1000);
    expect(component.handleError).toHaveBeenCalled();
  }));

  it('should call getSubTestSuiteList', fakeAsync(() => {
    component.testSuiteId = 'test_suit_9_1';
    const Response = [
      {
        'id': 9,
        'value': 'sub_test_suit_set_9',
        'items': [
          {
            'key': 'sub_test_suit_9_0',
            'label': 'sub_test_suit_9_0',
          },
          {
            'key': 'sub_test_suit_9_1',
            'label': 'sub_test_suit_9_1',
          },
        ],
      },
    ];
    spyOn(executorService, 'getSubTestSuiteList').and.returnValue(of(Response));
    component.getSubTestSuiteList();
    expect(component.subTestSuiteList).toEqual(Response[0].items);
    expect(component.loading).toEqual(false);
    executorService.getSubTestSuiteList = jasmine
      .createSpy()
      .and.returnValue(throwError(() => new Error('Error')));
    spyOn(component, 'handleError');
    component.getSubTestSuiteList();
    tick(1000);
    expect(component.handleError).toHaveBeenCalled();
  }));

  it('should call onRunTestSuiteChange and create test suite', fakeAsync(() => {
    component.runNameForm = new FormGroup({
      runName: new FormControl(''),
      runComment: new FormControl(''),
      autoReserve: new FormControl('true'),
    });
    component.runNameForm.controls['runName'].reset();
    component.runNameForm.controls['runComment'].reset();
    component.runNameForm.controls['runName'].disable();
    component.runNameForm.controls['runComment'].disable();
    component.runNameForm.updateValueAndValidity();
    component.showRunSuite = true;
    component.testSuiteForm = new FormGroup({
      readerId: new FormControl(component.readerId, [Validators.required]),
      regionId: new FormControl(component.regionId, [Validators.required]),
      testSuiteId: new FormControl(component.testSuiteId, [Validators.required]),
      subTestSuiteId: new FormControl(component.subTestSuiteId, [Validators.required]),
    });
    component.onRunTestSuiteChange({checked: true});
  }));
  it('should call onRunTestSuiteChange and run test profile', fakeAsync(() => {
    expect(component.showRunSuite).toEqual(false);
    expect(component.readerId).toEqual(component.readerId);
    expect(component.regionId).toEqual(component.regionId);
    expect(component.testSuiteId).toEqual('');
    expect(component.subTestSuiteId).toEqual('');
    component.onRunTestSuiteChange({checked: false});
  }));
  it('should call testSuiteRun', fakeAsync(() => {
    component.loading = true;
    const Response = {
      'data': {
        'id': 1,
        'test_type': component.testDetails.supportedTestId,
        'reader': component.readerId,
        'region': component.regionId,
        'test_suite': component.testSuiteId,
        'sub_test_suite': component.subTestSuiteId,
        'profile_id': component.profile_id,
      },
    };
    const navigateSpy = spyOn(router, 'navigate');
    spyOn(executorService, 'testSuiteRun').and.returnValue(of(Response));
    component.testSuiteRun();
    tick(1000);
    expect(executorService.testSuiteRun).toHaveBeenCalled();
    executorService.testSuiteRun = jasmine
      .createSpy()
      .and.returnValue(throwError(() => new Error('Error')));
    spyOn(component, 'handleError');
    component.testSuiteRun();
    tick(1000);
    expect(component.handleError).toHaveBeenCalled();
  }));
  it('should call nextPage() and initialize reservation form', fakeAsync(() => {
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
    component.testDetails.is_saved = true;
    component.testDetails.supportedTestId = 'BER.test1';
    spyOn(fixtureControlListingService, 'getFutureReservationList').and.returnValue(of(Response1));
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
    fixtureControlListingService.getFutureReservationList = jasmine
      .createSpy()
      .and.returnValue(throwError(() => new Error('Error')));
    spyOn(component, 'handleError');
  }));
  it('should call getFixtureAvailabilityStatus and set status values', fakeAsync(() => {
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
  it('should call getFixtureAvailabilityStatus and set status values', fakeAsync(() => {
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
  it('should call getFixtureAvailabilityStatus and set status values', fakeAsync(() => {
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
  it('should call getFixtureAvailabilityStatus and set status values', fakeAsync(() => {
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
  it('should call getFixtureAvailabilityStatus and handle errors', fakeAsync(() => {
    component.tokenData = {identity: 1};
    component.fixtureHistoryList = [];
    spyOn(fixtureControlListingService, 'getFixtureAvailabilityStatus').and.returnValue(
      throwError(() => new Error('Error'))
    );
    spyOn(component, 'getReservations');
    component.getFixtureAvailabilityStatus();
    tick(1000);
    expect(component.fixture_name).toEqual('');
    expect(component.pageTitle).toEqual('STAF test executor');
    expect(component.availabilityStatus).toEqual('');
  }));
  it('should call getReservations and set listing values', fakeAsync(() => {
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
  it('should call getUserName and set listing values', fakeAsync(() => {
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
  it('should call getUserName and handle errors', fakeAsync(() => {
    const id = 1;
    component.fixtureHistoryList = [];
    spyOn(authenticationService, 'getUserDetails').and.returnValue(
      throwError(() => new Error('Error'))
    );
    component.getUserName(id);
    tick(1000);
    expect(component.user_name).toEqual('');
  }));
  it('should call autoReserveChange and set auto-reserve values', () => {
    component.autoReserveChange({checked: true});
    expect(component.futureReservation).toBe(true);
    expect(component.viewCalendar).toBe(true);
    expect(component.reservationValid).toBe(true);
    component.autoReserveChange({checked: false});
    expect(component.futureReservation).toBe(false);
    expect(component.viewCalendar).toBe(false);
    expect(component.reservationValid).toBe(false);
  });
  it('should call cancel on button click', fakeAsync(() => {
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
    spyOn(fixtureControlListingService, 'getFutureReservationList').and.returnValue(of(Response1));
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
    component.cancel();
    tick(30000);
    expect(component.loading).toBe(false);
    expect(component.visible).toBe(false);
    expect(component.showCalendar).toBe(false);
    expect(component.loadMyEvents).toBe(false);
    expect(component.loadOtherEvents).toBe(false);
    fixtureControlListingService.getFutureReservationList = jasmine
      .createSpy()
      .and.returnValue(throwError(() => new Error('Error')));
    spyOn(component, 'handleError');
    component.cancel();
    tick(30000);
    expect(component.handleError).toHaveBeenCalled();
  }));
  it('should call cancel on button click and handle error', fakeAsync(() => {
    component.reservationList = [];
    spyOn(fixtureControlListingService, 'getFutureReservationList').and.returnValue(
      throwError(() => new Error('Error'))
    );
    component.cancel();
    tick(1000);
    expect(component.reservationList).toEqual([]);
  }));
  it('should call showDialog on button click', () => {
    component.fixture_id = 'taf_seattle_lab-1.7-fixture1';
    component.showDialog();
  });
});
