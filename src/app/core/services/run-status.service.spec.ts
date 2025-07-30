import {HttpClientTestingModule, HttpTestingController} from '@angular/common/http/testing';
import {TestBed} from '@angular/core/testing';
import {environment} from 'src/environments/environment';

import {RunStatusService} from './run-status.service';

describe('RunStatusService', () => {
  let service: RunStatusService;
  let httpController: HttpTestingController;
  const url = environment.baseUrl;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    service = TestBed.inject(RunStatusService);
    httpController = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call getRunStatus and return an status of test', (test_run_name = '6.ber_r700_fcc') => {
    const Response = {test_id: 1, test_run_status: 'PENDING'};

    let actualResponse = {};
    service.getRunStatus(test_run_name).subscribe((data) => {
      actualResponse = data;
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: `${url}/executor/api/run_status/${test_run_name}`,
    });
    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });

  it('should call getTestStatus and return an status of test', (test_run_name = '6.ber_r700_fcc') => {
    const Response = {test_id: 1, test_run_status: 'PENDING'};

    let actualResponse = {};
    service.getTestStatus(test_run_name).subscribe((data) => {
      actualResponse = data;
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: `${url}/executor/api/tests/${test_run_name}`,
    });
    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });

  it('should call getTestRunLog and details of test', (test_run_name = '6.ber_r700_fcc') => {
    const Response = {
      'status_id': 3,
      'created_at': '2022-05-11T19:30:30.814645',
      'additional_info': null,
      'fw_version': 'dishfoidhsfhs',
      'passed_tests': 0,
      'task_id': '33e3268a-d74b-4d5b-87b2-956f9c9277e5',
      'completed_tests': 0,
      'id': 2,
      'reservation_id': null,
      'finished_at': '2022-05-11T19:30:38.608447',
      'region': 'Region.FCC',
      'comments': 'ber test',
      'test_run_name': 'ber_r700_fcc34534',
      'fixture': 'taf_seattle_lab-1.7-fixture1',
      'created_by_id': 1,
      'test_overrides': [
        {
          'key': 'N_BITS_PER_PACKET',
          'value': '128',
        },
        {
          'key': 'N_PACKETS',
          'value': '1024',
        },
        {
          'key': 'TRIGGER_WITH_DELIMITER',
          'value': 'False',
        },
        {
          'key': 'SJ_RETURN_LOSS',
          'value': '10.0',
        },
        {
          'key': 'TAG_EMULATOR_LOSS',
          'value': '7.6',
        },
        {
          'key': 'BER_TARGETS_1',
          'value': '0.0001',
        },
        {
          'key': 'BER_TARGETS_2',
          'value': '0.001',
        },
      ],
      'total_tests': 5,
      'started_at': '2022-05-11T19:30:38.538187',
      'test_type': 'SA.spurious_emissions_fcc',
      'failed_tests': 0,
      'reader': 'R700ReaderType all',
    };

    let actualResponse = {};
    service.getTestRunLog(test_run_name).subscribe((data) => {
      actualResponse = data;
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: `${url}/executor/api/test_details/${test_run_name}`,
    });
    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });

  it('should call stopTestRun and stop a running test', (test_id = 2) => {
    const Response = {cancelled: true};

    let actualResponse = {};
    service.stopTestRun(test_id).subscribe((data) => {
      actualResponse = data;
    });
    const req = httpController.expectOne({
      method: 'POST',
      url: `${url}/taf_runner/cancel_run/${test_id}`,
    });
    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });
});
