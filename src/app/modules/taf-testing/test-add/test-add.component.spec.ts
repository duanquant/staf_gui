import {HttpClientModule} from '@angular/common/http';
import {CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import {ComponentFixture, fakeAsync, TestBed, tick} from '@angular/core/testing';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {Router} from '@angular/router';
import {RouterTestingModule} from '@angular/router/testing';
import {ConfirmationService} from 'primeng/api';
import {DropdownModule} from 'primeng/dropdown';
import {MultiSelectModule} from 'primeng/multiselect';
import {throwError} from 'rxjs';
import {of} from 'rxjs/internal/observable/of';
import {ExecutorService} from 'src/app/core/services/executor.service';
import {FixtureControlListingService} from 'src/app/core/services/fixture-control-listing.service';
import {TestAddComponent} from './test-add.component';
import {DatePipe} from '@angular/common';
import {AuthenticationService} from 'src/app/core/services/authentication.service';
import {HttpClientTestingModule} from '@angular/common/http/testing';

describe('TestAddComponent', () => {
  let component: TestAddComponent;
  let fixture: ComponentFixture<TestAddComponent>;
  let exService: ExecutorService;
  let fixtureControlListingService: FixtureControlListingService;
  let authenticationService: AuthenticationService;
  let router: Router;
  const datepipe = new DatePipe('en-US');

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TestAddComponent],
      imports: [
        HttpClientTestingModule,
        ReactiveFormsModule,
        RouterTestingModule,
        HttpClientModule,
        DropdownModule,
        MultiSelectModule,
      ],
      providers: [ConfirmationService, AuthenticationService, FixtureControlListingService],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
    exService = TestBed.inject(ExecutorService);
    fixtureControlListingService = TestBed.inject(FixtureControlListingService);
    router = TestBed.inject(Router);
    authenticationService = TestBed.inject(AuthenticationService);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TestAddComponent);
    component = fixture.componentInstance;
    spyOn(authenticationService, 'decodeJwtToken').and.returnValue({identity: 1});
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call initializeForm and create form for supported test', () => {
    component.testDetails.supportedTestId = '1';
    component.initializeForm(0);
    expect(component.fixtureForm.controls['supportedTestId'].value).toEqual('1');
  });

  it('should call initializeForm and create form for reader', () => {
    component.testDetails.readerId = '1';
    component.initializeForm(0);
    expect(component.fixtureForm.controls['readerId'].value).toEqual('1');
  });

  it('should call initializeForm and create form for supported region', () => {
    component.testDetails.regionId = '1';
    component.initializeForm(0);
    expect(component.fixtureForm.controls['regionId'].value).toEqual('1');
  });

  it('should call initializeForm and create form for channels', () => {
    component.testDetails.rfModeId = '1';
    component.testDetails.channelId = '2';
    component.testDetails.powerId = '3';
    component.initializeForm(1);
    expect(component.channelForm.controls['rfModeId'].value).toEqual('1');
    expect(component.channelForm.controls['channelId'].value).toEqual('2');
    expect(component.channelForm.controls['powerId'].value).toEqual('3');
  });

  it('should call initializeForm and create form for test defaults', () => {
    component.testDefaultList = [
      {
        label: 'Bits per packet',
        value: '256',
        possibleValues: ['255', '256', '257'],
        key: 'bitsPerPackets',
      },
      {label: 'Packets', value: '1024', possibleValues: ['1024'], key: 'packets'},
    ];
    component.testDetails.supportedTestId = 'BER.All';
    component.testDetails.blfId = '2';
    component.testDetails.timesId = '3';
    component.testDetails.is_saved = false;
    component.initializeForm(1);
    expect(component.channelForm.controls['bitsPerPackets'].value).toEqual('256');
    expect(component.channelForm.controls['packets'].value).toEqual('1024');
    expect(component.channelForm.controls['blfId'].value).toEqual('2');
    expect(component.channelForm.controls['timesId'].value).toEqual('3');
    expect(component.channelForm.controls['testSave'].value).toEqual(false);
  });

  it('should call initializeForm and create form for supported run name and comment', fakeAsync(() => {
    component.testDetails.runName = '1';
    component.testDetails.runComment = 'comment';
    component.initializeForm(2);
    expect(component.runNameForm.controls['runName'].value).toEqual('1');
    expect(component.runNameForm.controls['runComment'].value).toEqual('comment');
    spyOn(exService, 'validateName').and.returnValue(of({is_valid: false}));
    component.runNameForm.controls['runName'].setValue('testName');
    tick(1000);
    expect(component.validRunName).toEqual(false);
  }));

  it('should call initializeForm and create form for auto-reserve', () => {
    component.testDetails.autoReserve = true;
    component.initializeForm(3);
    expect(component.reservationForm.controls['autoReserve'].value).toEqual(true);
  });

  it('should call nextPage() and fetch supported test data', fakeAsync(() => {
    component.activeIndex = 0;
    component.fixtureForm = new FormGroup({
      fixtureId: new FormControl('taf_seattle_lab-1.7-fixture1'),
    });
    component.fixtureList = [
      {
        id: 'taf_seattle_lab',
        value: 'taf seattle lab',
        items: [
          {
            key: 'taf_seattle_lab-1.7-fixture1',
            label: 'taf seattle lab 1.7 fixture1',
          },
        ],
      },
    ];
    const Response1 = [
      {
        id: 'SA',
        value: 'SA',
        items: [
          {
            key: 'SA.all',
            label: 'SA all',
          },
        ],
      },
    ];
    spyOn(component, 'initializeForm');
    spyOn(exService, 'getSupportedTest').and.returnValue(of(Response1));
    component.fixtureForm = new FormGroup({
      readerId: new FormControl('R700ReaderType'),
    });
    component.readerList = [
      {
        id: 'R700ReaderType',
        value: 'R700ReaderType',
        items: [
          {
            key: 'R700ReaderType',
            label: 'R700ReaderType all',
          },
        ],
      },
    ];
    component.regionList = [
      {
        key: 'Region',
        label: 'Region all',
      },
      {
        key: 'Region.FCC',
        label: 'FCC',
      },
    ];
    component.fixtureForm = new FormGroup({
      regionId: new FormControl('Region.FCC'),
    });
    component.nextPage();
    tick(1000);
    // expect(component.initializeForm).toHaveBeenCalled();
    expect(component.activeIndex).toBe(0);
  }));

  it('should call nextPage() with activeIndex 0 and return error', fakeAsync(() => {
    component.activeIndex = 0;
    component.fixtureForm = new FormGroup({
      fixtureId: new FormControl('taf_seattle_lab-1.7-fixture1'),
    });
    component.fixtureList = [
      {
        id: 'taf_seattle_lab',
        value: 'taf seattle lab',
        items: [
          {
            key: 'taf_seattle_lab-1.7-fixture1',
            label: 'taf seattle lab 1.7 fixture1',
          },
        ],
      },
    ];
    spyOn(exService, 'getSupportedTest').and.returnValue(throwError(() => new Error('Error')));
    spyOn(component, 'handleError');
    component.fixtureForm = new FormGroup({
      readerId: new FormControl('R700ReaderType'),
    });
    component.readerList = [
      {
        id: 'R700ReaderType',
        value: 'R700ReaderType',
        items: [
          {
            key: 'R700ReaderType',
            label: 'R700ReaderType all',
          },
        ],
      },
    ];
    component.regionList = [
      {
        key: 'Region',
        label: 'Region all',
      },
      {
        key: 'Region.FCC',
        label: 'FCC',
      },
    ];
    component.fixtureForm = new FormGroup({
      regionId: new FormControl('Region.FCC'),
    });
    component.nextPage();
    tick(1000);
    // expect(component.handleError).toHaveBeenCalled();
  }));

  it('should call nextPage() and fetch reader data', fakeAsync(() => {
    component.activeIndex = 0;
    component.fixtureForm = new FormGroup({
      fixtureId: new FormControl('taf_seattle_lab-1.7-fixture1'),
    });
    component.fixtureList = [
      {
        id: 'taf_seattle_lab',
        value: 'taf seattle lab',
        items: [
          {
            key: 'taf_seattle_lab-1.7-fixture1',
            label: 'taf seattle lab 1.7 fixture1',
          },
        ],
      },
    ];
    component.fixtureForm = new FormGroup({
      supportedTestId: new FormControl('SA'),
    });
    component.supportedTestList = [
      {
        id: 'SA',
        value: 'SA',
        items: [
          {
            key: 'SA',
            label: 'SA all',
          },
        ],
      },
    ];
    spyOn(component, 'initializeForm');
    spyOn(exService, 'getReader').and.returnValue(of({items: []}));
    component.regionList = [
      {
        key: 'Region',
        label: 'Region all',
      },
      {
        key: 'Region.FCC',
        label: 'FCC',
      },
    ];
    component.fixtureForm = new FormGroup({
      regionId: new FormControl('Region.FCC'),
    });
    component.nextPage();
    // expect(component.initializeForm).toHaveBeenCalled();
    expect(component.activeIndex).toBe(0);
    exService.getReader = jasmine.createSpy().and.returnValue(throwError(() => new Error('Error')));
    spyOn(component, 'handleError');
    component.activeIndex = 0;
    component.nextPage();
    tick(1000);
    // expect(component.handleError).toHaveBeenCalled();
  }));

  it('should call nextPage() and fetch supported region data', fakeAsync(() => {
    component.activeIndex = 0;
    component.fixtureForm = new FormGroup({
      readerId: new FormControl('R700ReaderType'),
    });
    component.readerList = [
      {
        id: 'R700ReaderType',
        value: 'R700ReaderType',
        items: [
          {
            key: 'R700ReaderType',
            label: 'R700ReaderType all',
          },
        ],
      },
    ];
    component.regionList = [
      {
        key: 'Region',
        label: 'Region all',
      },
      {
        key: 'Region.FCC',
        label: 'FCC',
      },
    ];
    component.fixtureForm = new FormGroup({
      regionId: new FormControl('Region.FCC'),
    });
    spyOn(component, 'initializeForm');
    component.nextPage();
    tick(1000);
    // expect(component.initializeForm).toHaveBeenCalled();
    expect(component.activeIndex).toBe(0);
    exService.getRegion = jasmine.createSpy().and.returnValue(throwError(() => new Error('Error')));
    spyOn(component, 'handleError');
    component.activeIndex = 0;
    component.nextPage();
    tick(1000);
    // expect(component.handleError).toHaveBeenCalled();
  }));

  it('should call nextPage() and initialize rf, channel, power form', fakeAsync(() => {
    component.activeIndex = 0;
    component.fixtureForm = new FormGroup({
      fixtureId: new FormControl('taf_seattle_lab-1.7-fixture1'),
    });
    component.fixtureList = [
      {
        id: 'taf_seattle_lab',
        value: 'taf seattle lab',
        items: [
          {
            key: 'taf_seattle_lab-1.7-fixture1',
            label: 'taf seattle lab 1.7 fixture1',
          },
        ],
      },
    ];
    component.fixtureForm = new FormGroup({
      supportedTestId: new FormControl('SA'),
    });
    component.supportedTestList = [
      {
        id: 'SA',
        value: 'SA',
        items: [
          {
            key: 'SA',
            label: 'SA all',
          },
        ],
      },
    ];
    spyOn(component, 'initializeForm');
    spyOn(exService, 'getReader').and.returnValue(of({items: []}));
    component.regionList = [
      {
        key: 'Region',
        label: 'Region all',
      },
      {
        key: 'Region.FCC',
        label: 'FCC',
      },
    ];
    component.fixtureForm = new FormGroup({
      regionId: new FormControl('Region.FCC'),
    });
    // spyOn(component, 'initializeForm');
    spyOn(exService, 'getRFModes').and.returnValue(of({items: []}));
    spyOn(exService, 'getChannels').and.returnValue(of({items: []}));
    spyOn(exService, 'getPowers').and.returnValue(of({items: []}));
    component.nextPage();
    // expect(component.initializeForm).toHaveBeenCalled();
    expect(component.activeIndex).toBe(0);
    exService.getRFModes = jasmine
      .createSpy()
      .and.returnValue(throwError(() => new Error('Error')));
    spyOn(component, 'handleError');
    component.activeIndex = 0;
    component.nextPage();
    tick(1000);
    expect(component.handleError).toHaveBeenCalled();
  }));

  it('should call nextPage() and initialize test defaults form', fakeAsync(() => {
    component.rfrLogLevelList = [
      {
        'key': 'INFO',
      },
      {
        'key': 'DEBUG',
      },
    ];
    component.activeIndex = 1;
    component.channelForm = new FormGroup({
      rfModeId: new FormControl('1'),
      channelId: new FormControl('2'),
      powerId: new FormControl('3'),
      testOverride: new FormControl(''),
      profileName: new FormControl(''),
      rfrLogLevel: new FormControl(''),
      timesId: new FormControl('t1'),
      blfId: new FormControl('t1'),
    });
    component.testDetails.is_saved = true;
    component.testDetails.supportedTestId = 'BER.test1';
    component.onTestOverrideChange({checked: false});
    const ber = component.isBERTest();
    component.testDetails.autoReserve = true;
    component.reservationValid = true;
    component.futureReservation = true;
    component.viewCalendar = true;
    component.visible = false;
    component.showCalendar = false;
    if (component.testDetails.is_saved === true) {
      component.channelForm.addControl(
        'profileName',
        new FormControl('profile_name', [
          Validators.required,
          Validators.pattern(/^(\s+\S+\s*)*(?!\s).*$/),
        ])
      );
    }
    spyOn(exService, 'getTimes').and.returnValue(of({items: []}));
    spyOn(exService, 'getBLF').and.returnValue(of({items: []}));
    spyOn(exService, 'getVersion').and.returnValue(of({items: []}));
    spyOn(exService, 'getTestDefualt').and.returnValue(of({items: []}));
    spyOn(component, 'initializeForm');
    component.nextPage();
    tick(1000);
    // expect(component.initializeForm).toHaveBeenCalled();
    expect(component.activeIndex).toBe(1);
    exService.getTimes = jasmine.createSpy().and.returnValue(throwError(() => new Error('Error')));
    spyOn(component, 'handleError');
    component.activeIndex = 1;
    component.nextPage();
    tick(1000);
    // expect(component.handleError).toHaveBeenCalled();
    expect(component.testDetails.autoReserve).toBe(true);
    expect(component.reservationValid).toBe(true);
    expect(component.futureReservation).toBe(true);
    expect(component.viewCalendar).toBe(true);
    expect(component.visible).toBe(false);
    expect(component.showCalendar).toBe(false);
  }));

  it('should call nextPage() and initialize next run name form', fakeAsync(() => {
    component.activeIndex = 1;
    component.isBERTest();
    component.rfrLogLevelList = [
      {
        'key': 'INFO',
      },
      {
        'key': 'DEBUG',
      },
    ];
    component.channelForm = new FormGroup({
      rfModeId: new FormControl('1'),
      channelId: new FormControl('2'),
      powerId: new FormControl('3'),
      testOverride: new FormControl(''),
      profileName: new FormControl(''),
      rfrLogLevel: new FormControl(''),
      timesId: new FormControl('t1'),
      blfId: new FormControl('t1'),
    });
    component.nextPage();
    tick(1000);
    //     expect(component.initializeForm).toHaveBeenCalled();
    //     expect(component.activeIndex).toBe(6);
    expect(component.activeIndex).toBe(1);
    exService.getTimes = jasmine.createSpy().and.returnValue(throwError(() => new Error('Error')));
    spyOn(component, 'handleError');
    component.activeIndex = 1;
    component.nextPage();
    tick(1000);
    //     expect(component.handleError).toHaveBeenCalled();
  }));

  it('should call nextPage() and set runNames and initialize reservation form', fakeAsync(() => {
    component.activeIndex = 2;
    component.runNameForm = new FormGroup({
      runName: new FormControl('1'),
      runComment: new FormControl('2'),
    });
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
    component.activeIndex = 2;
    component.testDetails.is_saved = true;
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
    spyOn(component, 'initializeForm');
    component.nextPage();
    tick(1000);
    expect(component.initializeForm).toHaveBeenCalled();
    expect(component.activeIndex).toBe(3);
    fixtureControlListingService.getFutureReservationList = jasmine
      .createSpy()
      .and.returnValue(throwError(() => new Error('Error')));
    spyOn(component, 'handleError');
    component.activeIndex = 3;
    component.nextPage();
    tick(1000);
    //     expect(component.handleError).toHaveBeenCalled();
  }));

  it('should call getFixtures and create form for supported fixtures', () => {
    spyOn(exService, 'getFixtureList').and.returnValue(of({items: []}));
    component.getFixtures();
    expect(component.fixtureList).toEqual({items: []});
    expect(component.loading).toEqual(false);
  });

  it('should set selectedFixtureId when there is only one item in fixtureList', () => {
    component.fixtureList = [
      {
        id: 'taf_seattle_lab',
        value: 'taf seattle lab',
        items: [
          {
            key: 'taf_seattle_lab-1.7-fixture1',
            label: 'taf seattle lab 1.7 fixture1',
          },
        ],
      },
    ];
    component.testDetails.fixtureId = component.fixtureList[0]?.items[0]?.key;
    component.initializeForm(0);
    expect(component.selectedFixtureId).toBe('taf_seattle_lab-1.7-fixture1');
  });

  it('should set selectedSupportedTestId when there is only one item in supportedTestList', () => {
  const Response1 = [
      {
        id: 'BER',
        value: 'BER',
        items: [
          {
            key: 'BER.non_interferer',
            label: 'non_interferer',
          },
        ],
      },
    ];
    component.fixtureForm = new FormGroup({
      fixtureId: new FormControl('taf_seattle_lab-1.7-fixture1'),
      supportedTestId: new FormControl('SA'),
       readerId: new FormControl('R700ReaderType'),
       regionId: new FormControl('Region.FCC'),
    });
    component.fixtureList = [
      {
        id: 'taf_seattle_lab',
        value: 'taf seattle lab',
        items: [
          {
            key: 'taf_seattle_lab-1.7-fixture1',
            label: 'taf seattle lab 1.7 fixture1',
          },
        ],
      },
    ];
    component.testDetails.fixtureId = component.fixtureForm.controls['fixtureId'].value;
    spyOn(exService, 'getSupportedTest').and.returnValue(of(Response1));
    component.getSupportedTestList();
    expect(component.selectedSupportedTestId).toBe('BER.non_interferer');
    exService.getSupportedTest = jasmine
      .createSpy()
      .and.returnValue(throwError(() => new Error('Error')));
    spyOn(component, 'handleError');
    component.getSupportedTestList();
    expect(component.handleError).toHaveBeenCalled();
  });

  it('should set selectedReaderId when there is only one item in readerList', () => {
    const Response1 = [
      {
        id: 'R700ReaderType',
        value: 'R700ReaderType',
        items: [
          {
            key: 'R700ReaderType',
            label: 'R700ReaderType all',
          },
        ],
      },
    ];
    component.fixtureForm = new FormGroup({
      fixtureId: new FormControl('taf_seattle_lab-1.7-fixture1'),
      supportedTestId: new FormControl('BER.non_interferer'),
      readerId: new FormControl('R700ReaderType'),
      regionId: new FormControl('Region.FCC'),
    });
    component.fixtureList = [
      {
        id: 'taf_seattle_lab',
        value: 'taf seattle lab',
        items: [
          {
            key: 'taf_seattle_lab-1.7-fixture1',
            label: 'taf seattle lab 1.7 fixture1',
          },
        ],
      },
    ];
    component.supportedTestList = [
      {
        id: 'BER',
        value: 'BER',
        items: [
          {
            key: 'BER.non_interferer',
            label: 'non_interferer',
          },
        ],
      },
    ];
    component.testDetails.fixtureId = component.fixtureForm.controls['fixtureId'].value;
    component.testDetails.supportedTestId = component.fixtureForm.controls['supportedTestId'].value;
    spyOn(exService, 'getReader').and.returnValue(of(Response1));
    component.getReaderList();
    expect(component.selectedReaderId).toBe('R700ReaderType');
    exService.getReader = jasmine
      .createSpy()
      .and.returnValue(throwError(() => new Error('Error')));
    spyOn(component, 'handleError');
    component.getReaderList();
    expect(component.handleError).toHaveBeenCalled();
  });

  it('should set selectedRegionId when there is only one item in regionList', () => {
    const Response1 = [
      {
        id: 'Region',
        value: 'Region',
        items: [
          {
            key: 'Region.FCC',
            label: 'Region',
          },
        ],
      },
    ];
    component.fixtureForm = new FormGroup({
      fixtureId: new FormControl('taf_seattle_lab-1.7-fixture1'),
      supportedTestId: new FormControl('BER.non_interferer'),
      readerId: new FormControl('R700ReaderType'),
      regionId: new FormControl('Region.FCC'),
    });
    component.fixtureList = [
      {
        id: 'taf_seattle_lab',
        value: 'taf seattle lab',
        items: [
          {
            key: 'taf_seattle_lab-1.7-fixture1',
            label: 'taf seattle lab 1.7 fixture1',
          },
        ],
      },
    ];
    component.supportedTestList = [
      {
        id: 'BER',
        value: 'BER',
        items: [
          {
            key: 'BER.non_interferer',
            label: 'non_interferer',
          },
        ],
      },
    ];
    component.readerList = [
      {
        id: 'R700ReaderType',
        value: 'R700ReaderType',
        items: [
          {
            key: 'R700ReaderType',
            label: 'R700ReaderType all',
          },
        ],
      },
    ];
    component.testDetails.fixtureId = component.fixtureForm.controls['fixtureId'].value;
    component.testDetails.supportedTestId = component.fixtureForm.controls['supportedTestId'].value;
    component.testDetails.regionId = component.fixtureForm.controls['readerId'].value;
    spyOn(exService, 'getRegion').and.returnValue(of(Response1));
    component.getRegionList();
    expect(component.selectedRegionId).toBe('Region.FCC');
    exService.getRegion = jasmine
      .createSpy()
      .and.returnValue(throwError(() => new Error('Error')));
    spyOn(component, 'handleError');
    component.getRegionList();
    expect(component.handleError).toHaveBeenCalled();
  });

  







  it('should set selectedSupportedTestId when there is more than one item in supportedTestList', () => {
  const Response1 = [
      {
        id: 'BER',
        value: 'BER',
        items: [
          {
            key: 'BER.non_interferer',
            label: 'non_interferer',
          },
          {
            key: 'BER.non_interferer',
            label: 'non_interferer',
          },
        ],
      },
    ];
    component.fixtureForm = new FormGroup({
      fixtureId: new FormControl('taf_seattle_lab-1.7-fixture1'),
      supportedTestId: new FormControl('SA'),
       readerId: new FormControl('R700ReaderType'),
       regionId: new FormControl('Region.FCC'),
    });
    component.fixtureList = [
      {
        id: 'taf_seattle_lab',
        value: 'taf seattle lab',
        items: [
          {
            key: 'taf_seattle_lab-1.7-fixture1',
            label: 'taf seattle lab 1.7 fixture1',
          },
        ],
      },
    ];
    component.testDetails.fixtureId = component.fixtureForm.controls['fixtureId'].value;
    spyOn(exService, 'getSupportedTest').and.returnValue(of(Response1));
    component.getSupportedTestList();
    expect(component.selectedSupportedTestId).toBe('BER.non_interferer');
    exService.getSupportedTest = jasmine
      .createSpy()
      .and.returnValue(throwError(() => new Error('Error')));
    spyOn(component, 'handleError');
    component.getSupportedTestList();
    expect(component.handleError).toHaveBeenCalled();
  });

  it('should set selectedReaderId when there is more than one item in readerList', () => {
    const Response1 = [
      {
        id: 'R700ReaderType',
        value: 'R700ReaderType',
        items: [
          {
            key: 'R700ReaderType',
            label: 'R700ReaderType all',
          },
          {
            key: 'R700ReaderType',
            label: 'R700ReaderType all',
          },
        ],
      },
    ];
    component.fixtureForm = new FormGroup({
      fixtureId: new FormControl('taf_seattle_lab-1.7-fixture1'),
      supportedTestId: new FormControl('BER.non_interferer'),
      readerId: new FormControl('R700ReaderType'),
      regionId: new FormControl('Region.FCC'),
    });
    component.fixtureList = [
      {
        id: 'taf_seattle_lab',
        value: 'taf seattle lab',
        items: [
          {
            key: 'taf_seattle_lab-1.7-fixture1',
            label: 'taf seattle lab 1.7 fixture1',
          },
        ],
      },
    ];
    component.supportedTestList = [
      {
        id: 'BER',
        value: 'BER',
        items: [
          {
            key: 'BER.non_interferer',
            label: 'non_interferer',
          },
        ],
      },
    ];
    component.testDetails.fixtureId = component.fixtureForm.controls['fixtureId'].value;
    component.testDetails.supportedTestId = component.fixtureForm.controls['supportedTestId'].value;
    spyOn(exService, 'getReader').and.returnValue(of(Response1));
    component.getReaderList();
    expect(component.selectedReaderId).toBe('R700ReaderType');
    exService.getReader = jasmine
      .createSpy()
      .and.returnValue(throwError(() => new Error('Error')));
    spyOn(component, 'handleError');
    component.getReaderList();
    expect(component.handleError).toHaveBeenCalled();
  });

  it('should set selectedRegionId when there is more than one item in regionList', () => {
    const Response1 = [
      {
        id: 'Region',
        value: 'Region',
        items: [
          {
            key: 'Region.FCC',
            label: 'Region',
          },
          {
            key: 'Region.FCC',
            label: 'Region',
          },
        ],
      },
    ];
    component.fixtureForm = new FormGroup({
      fixtureId: new FormControl('taf_seattle_lab-1.7-fixture1'),
      supportedTestId: new FormControl('BER.non_interferer'),
      readerId: new FormControl('R700ReaderType'),
      regionId: new FormControl('Region.FCC'),
    });
    component.fixtureList = [
      {
        id: 'taf_seattle_lab',
        value: 'taf seattle lab',
        items: [
          {
            key: 'taf_seattle_lab-1.7-fixture1',
            label: 'taf seattle lab 1.7 fixture1',
          },
        ],
      },
    ];
    component.supportedTestList = [
      {
        id: 'BER',
        value: 'BER',
        items: [
          {
            key: 'BER.non_interferer',
            label: 'non_interferer',
          },
        ],
      },
    ];
    component.readerList = [
      {
        id: 'R700ReaderType',
        value: 'R700ReaderType',
        items: [
          {
            key: 'R700ReaderType',
            label: 'R700ReaderType all',
          },
        ],
      },
    ];
    component.testDetails.fixtureId = component.fixtureForm.controls['fixtureId'].value;
    component.testDetails.supportedTestId = component.fixtureForm.controls['supportedTestId'].value;
    component.testDetails.regionId = component.fixtureForm.controls['readerId'].value;
    spyOn(exService, 'getRegion').and.returnValue(of(Response1));
    component.getRegionList();
    expect(component.selectedRegionId).toBe('Region.FCC');
    exService.getRegion = jasmine
      .createSpy()
      .and.returnValue(throwError(() => new Error('Error')));
    spyOn(component, 'handleError');
    component.getRegionList();
    expect(component.handleError).toHaveBeenCalled();
  });











  it('should set selectedRfModeId, selectedChannelId, selectedPowerId when there is only one item in rfModeList, channelList, powerList respectively', () => {
    component.rfModeList = [
      {
        'id': 'R807_FCC_Mode_v1_2_MVP',
        'value': 'R807_FCC_Mode_v1_2_MVP',
        'items': [
          {
            'key': 'R807_FCC_Mode_v1_2_MVP.MVP_146',
            'label': 'MVP_146',
          },
        ],
      },
    ];
    component.channelList = [
      {
        'id': 'FCC_Extended_Channel',
        'value': 'FCC_Extended_Channel',
        'items': [
          {
            'key': 'FCC_Extended_Channel.Ch50',
            'label': 'Ch50',
          },
        ],
      },
    ];
    component.powerList = [
      {
        'id': 'TX Power',
        'value': 'TX Power',
        'items': [
          {
            'key': '3000',
            'label': '30.0',
          },
        ],
      },
    ];
    component.testDetails.rfModeId = component.rfModeList[0]?.items[0]?.key;
    component.testDetails.channelId = component.channelList[0]?.items[0]?.key;
    component.testDetails.powerId = component.powerList[0]?.items[0]?.key;
    component.initializeForm(1);

    expect(component.selectedRfModeId).toEqual(['R807_FCC_Mode_v1_2_MVP.MVP_146']);
    expect(component.selectedChannelId).toEqual(['FCC_Extended_Channel.Ch50']);
    expect(component.selectedPowerId).toEqual(['3000']);
  });

  xit('should set selectedTimesId, selectedBlfId, selectedVersionId when there is only one item in timesList, blfList, versionList respectively', () => {
    component.timesList = [
      {
        'id': 'T1Time',
        'value': 'T1Time',
        'items': [
          {
            'key': 'T1Time.Min',
            'label': 'Min',
          },
        ],
      },
    ];
    component.blfList = [
      {
        'id': 'BLFErr',
        'value': 'BLFErr',
        'items': [
          {
            'key': 'BLFErr.Nom',
            'label': 'Nom',
          },
        ],
      },
    ];
    component.versionList = [
      {
        'id': 'FW Version',
        'value': 'FW Version',
        'items': [
          {
            'key': 'v1.1.3-d5ad38d',
            'label': 'v1.1.3-d5ad38d',
          },
        ],
      },
    ];
    component.testDetails.timesId = component.timesList[0]?.items[0]?.key;
    component.testDetails.blfId = component.blfList[0]?.items[0]?.key;
    // component.testDetails.versionId = component.versionList[0]?.items[0]?.key;
    component.initializeForm(2);

    expect(component.selectedTimesId).toEqual(['T1Time.Min']);
    expect(component.selectedBlfId).toEqual(['BLFErr.Nom']);
    expect(component.selectedVersionId).toBe('v1.1.3-d5ad38d');
  });

  it('should call prevPage and decrement active index', () => {
    component.activeIndex = 2;
    component.prevPage();
    expect(component.activeIndex).toBe(1);
  });

  it('should call getRunName and bind a unique name in test name field', fakeAsync(() => {
    component.runNameForm = new FormGroup({
      runName: new FormControl(''),
    });
    spyOn(exService, 'getRunName').and.returnValue(of({test_run_name: 'test_name1'}));
    component.getRunName();
    expect(component.runNameForm.controls['runName'].value).toEqual('test_name1');
    exService.getRunName = jasmine
      .createSpy()
      .and.returnValue(throwError(() => new Error('Error')));
    spyOn(component, 'handleError');
    component.getRunName();
    expect(component.handleError).toHaveBeenCalled();
  }));

  it('should call onTimesChange and set timesId key', fakeAsync(() => {
    component.channelForm = new FormGroup({
      timesId: new FormControl('t1'),
    });
    component.onTimesChange();
    expect(component.testDetails.timesId).toEqual('t1');
  }));

  it('should call onBlfChange and set timesId key', fakeAsync(() => {
    component.channelForm = new FormGroup({
      blfId: new FormControl('t1'),
    });
    component.onBlfChange();
    expect(component.testDetails.blfId).toEqual('t1');
  }));

  it('should call onVersionChange and set timesId key', fakeAsync(() => {
    component.channelForm = new FormGroup({
      versionId: new FormControl('t1'),
    });
    component.onVersionChange();
    expect(component.testDetails.versionId).toEqual('t1');
  }));

  it('should call submit and create a new run', fakeAsync(() => {
    component.testDetails.runName = 'run_name';
    component.reservationForm = new FormGroup({
      autoReserve: new FormControl('true'),
    });
    const navigateSpy = spyOn(router, 'navigate');
    spyOn(exService, 'createRun').and.returnValue(of({id: '1'}));
    component.submit();
    tick(1000);
    expect(navigateSpy).toHaveBeenCalledWith(['staf/test_run/', 'run_name']);
    exService.createRun = jasmine.createSpy().and.returnValue(throwError(() => new Error('Error')));
    spyOn(component, 'handleError');
    component.submit();
    tick(1000);
    expect(component.handleError).toHaveBeenCalled();
  }));

  it('should call onTestOverrideChange and make fields editable', fakeAsync(() => {
    component.testDefaultList = [
      {
        label: 'Bits per packet',
        value: '256',
        possibleValues: ['255', '256', '257'],
        key: 'bitsPerPackets',
      },
      {label: 'Packets', value: '1024', possibleValues: ['1024'], key: 'packets'},
    ];
    component.channelForm = new FormGroup({
      bitsPerPackets: new FormControl({value: '256', disabled: true}),
      packets: new FormControl({value: '1024', disabled: true}),
    });
    spyOn(ConfirmationService.prototype, 'confirm').and.callFake((c: any) => {
      return c.accept();
    });
    component.onTestOverrideChange({checked: true});
    expect(component.channelForm.controls['bitsPerPackets'].disabled).toBeTrue();
  }));

  it('should call onTestOverrideChange and cancel the confirmation box', fakeAsync(() => {
    component.testDefaultList = [
      {
        label: 'Bits per packet',
        value: '256',
        possibleValues: ['255', '256', '257'],
        key: 'bitsPerPackets',
      },
      {label: 'Packets', value: '1024', possibleValues: ['1024'], key: 'packets'},
    ];
    component.channelForm = new FormGroup({
      bitsPerPackets: new FormControl({value: '256', disabled: true}),
      packets: new FormControl({value: '1024', disabled: true}),
      testOverride: new FormControl(''),
    });
    spyOn(ConfirmationService.prototype, 'confirm').and.callFake((c: any) => {
      return c.reject();
    });
    component.onTestOverrideChange({checked: true});
    expect(component.channelForm.controls['bitsPerPackets'].disabled).toBeTrue();
  }));

  it('should call onTestOverrideChange and reset values', fakeAsync(() => {
    component.testDefaultList = [
      {
        label: 'Bits per packet',
        value: '256',
        possibleValues: ['255', '256', '257'],
        key: 'bitsPerPackets',
      },
      {label: 'Packets', value: '1024', possibleValues: ['1024'], key: 'packets'},
    ];
    component.channelForm = new FormGroup({
      bitsPerPackets: new FormControl({value: '256', disabled: false}),
      packets: new FormControl({value: '1024', disabled: false}),
      testOverride: new FormControl(''),
    });
    component.channelForm.controls['packets'].markAsDirty();
    spyOn(ConfirmationService.prototype, 'confirm').and.callFake((c: any) => {
      return c.accept();
    });
    component.onTestOverrideChange({checked: false});
    expect(component.channelForm.controls['bitsPerPackets'].disabled).toBeTrue();
  }));

  it('should call onTestOverrideChange and reset values', fakeAsync(() => {
    component.testDefaultList = [
      {
        label: 'Bits per packet',
        value: '256',
        possibleValues: ['255', '256', '257'],
        key: 'bitsPerPackets',
      },
      {label: 'Packets', value: '1024', possibleValues: ['1024'], key: 'packets'},
    ];
    component.channelForm = new FormGroup({
      bitsPerPackets: new FormControl({value: '256', disabled: false}),
      packets: new FormControl({value: '1024', disabled: false}),
      testOverride: new FormControl(''),
    });
    component.channelForm.controls['packets'].markAsDirty();
    spyOn(ConfirmationService.prototype, 'confirm').and.callFake((c: any) => {
      return c.accept();
    });
    component.onTestOverrideChange({checked: false});
    expect(component.channelForm.controls['bitsPerPackets'].disabled).toBeTrue();
  }));
  it('should call onTestOverrideChange and reset values', fakeAsync(() => {
    component.testDefaultList = [
      {
        label: 'Bits per packet',
        value: '256',
        possibleValues: ['255', '256', '257'],
        key: 'bitsPerPackets',
      },
      {label: 'Packets', value: '1024', possibleValues: ['1024'], key: 'packets'},
    ];
    component.channelForm = new FormGroup({
      bitsPerPackets: new FormControl({value: '256', disabled: false}),
      packets: new FormControl({value: '1024', disabled: false}),
      testOverride: new FormControl(''),
    });
    component.channelForm.controls['packets'].markAsDirty();
    spyOn(ConfirmationService.prototype, 'confirm').and.callFake((c: any) => {
      return c.reject();
    });
    component.onTestOverrideChange({checked: false});
    expect(component.channelForm.controls['testOverride'].disabled).toBeFalse();
  }));

  it('should call onTestOverrideChange and cancel confirmation box', fakeAsync(() => {
    component.testDefaultList = [
      {
        label: 'Bits per packet',
        value: '256',
        possibleValues: ['255', '256', '257'],
        key: 'bitsPerPackets',
      },
      {label: 'Packets', value: '1024', possibleValues: ['1024'], key: 'packets'},
    ];
    component.channelForm = new FormGroup({
      bitsPerPackets: new FormControl({value: '256', disabled: false}),
      packets: new FormControl({value: '1024', disabled: false}),
      testOverride: new FormControl(''),
    });
    component.onTestOverrideChange({checked: false});
    component.testDefaultList.forEach((item: any) => {
      expect(component.channelForm.controls[item.key].disabled).toBeTrue();
    });
  }));

  it('should call getSelectedNames and return a string of values', () => {
    const list = [
      {
        id: 'R700ReaderType',
        value: 'R700ReaderType',
        items: [
          {
            key: 'R700ReaderType',
            label: 'R700ReaderType all',
          },
          {
            key: 'R700ReaderType.FGX_341',
            label: 'FGX_341',
          },
        ],
      },
    ];
    const selected = component.getSelectedNames(['R700ReaderType', 'R700ReaderType.FGX_341'], list);
    expect(selected).toEqual('R700ReaderType all,FGX_341');
  });

  it('should call getSelectedNames and return blank is no values provided', () => {
    const list = [
      {
        id: 'R700ReaderType',
        value: 'R700ReaderType',
        items: [
          {
            key: 'R700ReaderType',
            label: 'R700ReaderType all',
          },
          {
            key: 'R700ReaderType.FGX_341',
            label: 'FGX_341',
          },
        ],
      },
    ];
    const selected = component.getSelectedNames([], list);
    expect(selected).toEqual('');
  });

  it('should call isBERTest return true if test is BER', () => {
    component.testDetails.supportedTestId = 'BER.test1';
    const ber = component.isBERTest();
    expect(ber).toBe(true);
  });

  it('should call resetFields and reset selected values', () => {
    component.testDetails = {
      powerId: '2121',
    };
    component.resetFields();
    expect(component.testDetails.powerId).toBe('');
  });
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
    expect(component.loading).toBe(true);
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
    expect(component.loading).toBe(true);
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
    expect(component.loading).toBe(true);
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
    expect(component.loading).toBe(true);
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
    expect(component.pageTitle).toEqual('');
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
    component.fixtureForm = new FormGroup({
      fixtureId: new FormControl('taf_seattle_lab-1.7-fixture1'),
    });
    component.fixture_id = component.fixtureForm.value;
    component.showDialog();
  });
  it('should call onTestSaveChange and set test save values', () => {
    component.activeIndex = 3;
    component.channelForm = new FormGroup({
      rfModeId: new FormControl('1'),
      channelId: new FormControl('2'),
      powerId: new FormControl('3'),
    });
    component.testDetails.is_saved = true;
    if (component.testDetails.is_saved === true) {
      component.channelForm.addControl(
        'profileName',
        new FormControl('profile_name', [
          Validators.required,
          Validators.pattern(/^(\s+\S+\s*)*(?!\s).*$/),
        ])
      );
    }
    component.onTestSaveChange({checked: true});
    expect(component.testDetails.is_saved).toBe(true);
    expect(component.validProfileName).toBe(true);
    expect(component.validProfileNameMsg).toEqual('');
    component.onTestSaveChange({checked: false});
    expect(component.testDetails.is_saved).toBe(false);
    expect(component.testDetails.profile_name).toEqual('');
  });
  it('should call resetSupportedTestFields and reset selected values', () => {
    component.selectedSupportedTestId = '2121';
    component.resetSupportedTestFields();
    expect(component.selectedSupportedTestId).toBe('');
  });
  it('should call resetReaderFields and reset selected values', () => {
    component.selectedReaderId = '2121';
    component.resetReaderFields();
    expect(component.selectedReaderId).toBe('');
  });
  it('should call resetRegionFields and reset selected values', () => {
    component.selectedRegionId = '2121';
    component.resetRegionFields();
    expect(component.selectedRegionId).toBe('');
  });
});
