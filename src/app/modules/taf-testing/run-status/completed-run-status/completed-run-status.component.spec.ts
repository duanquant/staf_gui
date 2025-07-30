import {HttpClientTestingModule} from '@angular/common/http/testing';
import {CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import {ComponentFixture, fakeAsync, TestBed, tick} from '@angular/core/testing';
import {Router} from '@angular/router';
import {RouterTestingModule} from '@angular/router/testing';
import {ConfirmationService, MessageService} from 'primeng/api';
import {of, throwError} from 'rxjs';
import {RunStatusService} from 'src/app/core/services/run-status.service';
import {TestListComponent} from '../../test-list/test-list.component';

import {CompletedRunStatusComponent} from './completed-run-status.component';

describe('CompletedRunStatusComponent', () => {
  let component: CompletedRunStatusComponent;
  let fixture: ComponentFixture<CompletedRunStatusComponent>;
  let runStatusService: RunStatusService;

  let router: Router;
  const routes = [
    {
      path: 'staf',
      component: TestListComponent,
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CompletedRunStatusComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      imports: [HttpClientTestingModule, RouterTestingModule.withRoutes(routes)],
      providers: [RunStatusService, ConfirmationService, MessageService],
    }).compileComponents();
    runStatusService = TestBed.inject(RunStatusService);
    router = TestBed.get(Router);
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CompletedRunStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call getTestRunLog and get test run log details', fakeAsync(() => {
    const run_name = 'ber_r700_fcc34534';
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
      'tx_power': [3000],
      'fixture_name': 'taf seattle lab 1.7 fixture1',
      'test_run_status': ['COMPLETED'],
    };

    spyOn(runStatusService, 'getTestRunLog').and.returnValue(of(Response));
    component.getTestRunLog(run_name);
    tick(1000);
    const test_type = Response.test_type;
    const reader = Response.reader;
    const region = Response.region;
    expect(component.testRunLog.fixtureName).toEqual(Response.fixture_name);
    expect(component.testRunLog.supportedTestGroup).toEqual('' + test_type.split('.')[0]);
    expect(component.testRunLog.supportedTestName).toEqual('' + test_type.split('.')[1]);
    expect(component.testRunLog.readerName).toEqual('' + reader.split('.')[1]);
    expect(component.testRunLog.regionName).toEqual('' + region.split('.')[1]);
    expect(component.testRunLog.rfModeName).toEqual(
      component.getSecondPartArrayJoin(Response.rf_mode)
    );
    expect(component.testRunLog.channelName).toEqual(
      component.getSecondPartArrayJoin(Response.channel)
    );
    expect(component.testRunLog.powerName).toEqual(
      Response.tx_power.map((num: number) => num / 100).join()
    );
    expect(component.testRunLog.blfName).toEqual(
      component.getSecondPartArrayJoin(Response.blf_offset)
    );
    expect(component.testRunLog.timesName).toEqual(
      component.getSecondPartArrayJoin(Response.t1_time)
    );
    expect(component.testRunLog.versionName).toEqual(Response.fw_version);
    expect(component.testRunLog.runStatus).toEqual(Response.test_run_status[0]);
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

  it('should call getTestRunLog and handle error', fakeAsync(() => {
    const run_name = 'ber_r700_fcc34534';
    spyOn(runStatusService, 'getTestRunLog').and.returnValue(throwError(() => new Error('Error')));
    component.getTestRunLog(run_name);
    tick(3000);
    expect(component.testRunLog).toEqual({});
    router.navigate(['staf']);
  }));
});
