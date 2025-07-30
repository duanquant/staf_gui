import {HttpClientTestingModule, HttpTestingController} from '@angular/common/http/testing';
import {TestBed} from '@angular/core/testing';
import {environment} from 'src/environments/environment';

import {FixtureControlListingService} from './fixture-control-listing.service';

describe('FixtureControlListingService', () => {
  let service: FixtureControlListingService;
  let httpController: HttpTestingController;
  const url = environment.baseUrl;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    httpController = TestBed.inject(HttpTestingController);
    service = TestBed.inject(FixtureControlListingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call getFixtureAvailabilityList and return an array of test list', () => {
    const Response = [
      {
        'is_available': true,
        'fixture_id': 'taf_seattle_lab-1.7-fixture1',
        'label': 'taf seattle lab 1.7 fixture1',
      },
    ];
    let actualResponse = {};
    service.getFixtureAvailabilityList().subscribe((data: any) => {
      actualResponse = data;
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: `${url}/reservation/fixtures`,
    });
    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });

  it('should call getMyReservationList and return an array of test list', (start = 1, limit = 10000, user_id = 1) => {
    const Response = {
      total_rows: 5,
      results: [
        {
          'reserved_from': '2022-05-24T19:36:29.251698',
          'id': 1,
          'created_at': '2022-05-24T19:36:29.253350',
          'fixture': 'taf_seattle_lab-1.7-fixture1',
          'user_id': 1,
          'reserved_to': '2022-05-24T20:39:29.251714',
          'reservation_type': true,
          'user_name': 'Impinj',
        },
      ],
    };
    let actualResponse = {};
    service.getMyReservationList(start, limit, user_id).subscribe((data: any) => {
      actualResponse = data;
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: `${url}/executor/api/reservation_list?start=${start}&limit=${limit}&user_id=${user_id}`,
    });
    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });

  it('should call getOtherReservationList and return an array of test list', (start = 1, limit = 10000) => {
    const Response = {
      total_rows: 5,
      results: [
        {
          'reserved_from': '2022-05-24T19:36:29.251698',
          'id': 1,
          'created_at': '2022-05-24T19:36:29.253350',
          'fixture': 'taf_seattle_lab-1.7-fixture1',
          'user_id': 1,
          'reserved_to': '2022-05-24T20:39:29.251714',
          'reservation_type': true,
          'user_name': 'Impinj',
        },
      ],
    };
    let actualResponse = {};
    service.getOtherReservationList(start, limit).subscribe((data: any) => {
      actualResponse = data;
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: `${url}/executor/api/reservation_list?start=${start}&limit=${limit}`,
    });
    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });
  it('should call getMyReservationList and return an array of list', (start = 1, limit = 10000, user_id = 1, startDate = '2023-02-05T23:30:00', endDate = '2023-02-06T00:00:00', fixture = 'taf_seattle_lab-1.7-fixture1') => {
    const Response = {
      'total_rows': 4,
      'results': [
        {
          'reserved_from': '2023-02-05T23:30:00',
          'id': 5,
          'fixture': 'taf_seattle_lab-1.7-fixture1',
          'user_id': 1,
          'created_at': '2023-02-05T23:30:00',
          'reservation_type': false,
          'reserved_to': '2023-02-06T00:00:00',
          'user_name': 'Impinj',
          'test_run_name': null,
        },
        {
          'reserved_from': '2023-02-05T23:30:00',
          'id': 6,
          'fixture': 'taf_seattle_lab-1.7-fixture1',
          'user_id': 1,
          'created_at': '2023-02-05T23:30:00',
          'reservation_type': false,
          'reserved_to': '2023-02-06T00:00:00',
          'user_name': 'Impinj',
          'test_run_name': null,
        },
        {
          'reserved_from': '2023-02-05T23:30:00',
          'id': 8,
          'fixture': 'taf_seattle_lab-1.7-fixture1',
          'user_id': 1,
          'created_at': '2023-02-05T23:30:00',
          'reservation_type': false,
          'reserved_to': '2023-02-06T00:00:00',
          'user_name': 'Impinj',
          'test_run_name': null,
        },
        {
          'reserved_from': '2023-02-05T23:30:00',
          'id': 7,
          'fixture': 'taf_seattle_lab-1.7-fixture1',
          'user_id': 1,
          'created_at': '2023-02-05T23:30:00',
          'reservation_type': false,
          'reserved_to': '2023-02-06T00:00:00',
          'user_name': 'Impinj',
          'test_run_name': null,
        },
      ],
    };
    let actualResponse = {};
    service
      .getMyReservationList(start, limit, user_id, startDate, endDate, fixture)
      .subscribe((data: any) => {
        actualResponse = data;
      });
    const req = httpController.expectOne({
      method: 'GET',
      url: `${url}/executor/api/reservation_list?start=${start}&limit=${limit}&user_id=${user_id}&from_date=${startDate}&to_date=${endDate}&fixture=${fixture}`,
    });
    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });

  it('should call getOtherReservationList and return an array of list', (start = 1, limit = 10000, startDate = '2022-05-24T19:36:29.251698', endDate = '2023-02-06T00:00:00', fixture = 'taf_seattle_lab-1.7-fixture1') => {
    const Response = {
      total_rows: 1,
      results: [
        {
          'reserved_from': '2022-05-24T19:36:29.251698',
          'id': 1,
          'created_at': '2022-05-24T19:36:29.251698',
          'fixture': 'taf_seattle_lab-1.7-fixture1',
          'user_id': 1,
          'reserved_to': '2023-02-06T00:00:00',
          'reservation_type': true,
          'user_name': 'Impinj',
        },
      ],
    };
    let actualResponse = {};
    service
      .getOtherReservationList(start, limit, startDate, endDate, fixture)
      .subscribe((data: any) => {
        actualResponse = data;
      });
    const req = httpController.expectOne({
      method: 'GET',
      url: `${url}/executor/api/reservation_list?start=${start}&limit=${limit}&from_date=${startDate}&to_date=${endDate}&fixture=${fixture}`,
    });
    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });
  it('should call getFutureReservationList and return an array of list', (start = 1, limit = 10000, user_id = 1, fixture = 'taf_seattle_lab-1.7-fixture1') => {
    const Response = {
      'total_rows': 4,
      'results': [
        {
          'reserved_from': '2023-02-05T23:30:00',
          'id': 5,
          'fixture': 'taf_seattle_lab-1.7-fixture1',
          'user_id': 1,
          'created_at': '2023-02-05T23:30:00',
          'reservation_type': false,
          'reserved_to': '2023-02-06T00:00:00',
          'user_name': 'Impinj',
          'test_run_name': null,
        },
        {
          'reserved_from': '2023-02-05T23:30:00',
          'id': 6,
          'fixture': 'taf_seattle_lab-1.7-fixture1',
          'user_id': 1,
          'created_at': '2023-02-05T23:30:00',
          'reservation_type': false,
          'reserved_to': '2023-02-06T00:00:00',
          'user_name': 'Impinj',
          'test_run_name': null,
        },
        {
          'reserved_from': '2023-02-05T23:30:00',
          'id': 8,
          'fixture': 'taf_seattle_lab-1.7-fixture1',
          'user_id': 1,
          'created_at': '2023-02-05T23:30:00',
          'reservation_type': false,
          'reserved_to': '2023-02-06T00:00:00',
          'user_name': 'Impinj',
          'test_run_name': null,
        },
        {
          'reserved_from': '2023-02-05T23:30:00',
          'id': 7,
          'fixture': 'taf_seattle_lab-1.7-fixture1',
          'user_id': 1,
          'created_at': '2023-02-05T23:30:00',
          'reservation_type': false,
          'reserved_to': '2023-02-06T00:00:00',
          'user_name': 'Impinj',
          'test_run_name': null,
        },
      ],
    };
    let actualResponse = {};
    service.getFutureReservationList(start, limit, user_id, fixture).subscribe((data: any) => {
      actualResponse = data;
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: `${url}/executor/api/reservation_list?start=${start}&limit=${limit}&user_id=${user_id}&fixture=${fixture}`,
    });
    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });
  it('should call releaseReservation and change reservation to date', (id = 1, fromDate = '2022-06-01 13:10:00', newDate = '2022-06-01 13:13:13') => {
    const Response = {
      'data': {
        'test_run_name': 'ber_r700_fcc34534',
        'id': 2,
      },
    };
    let actualResponse = {};
    service.releaseReservation(id, fromDate, newDate).subscribe((data) => {
      actualResponse = data;
    });
    const req = httpController.expectOne(`${url}/executor/reservation/${id}`);
    expect(req.request.method).toEqual('PUT');
    expect(req.request.body).toEqual({'reserved_from': fromDate, 'reserved_to': newDate});

    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });
  it('should call deleteReservation and delete', (id = 1) => {
    const Response = {
      'message': 'Deleted',
    };
    let actualResponse = {};
    service.deleteReservation(id).subscribe((data) => {
      actualResponse = data;
    });
    const req = httpController.expectOne(`${url}/executor/reservation/${id}`);
    expect(req.request.method).toEqual('DELETE');

    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });
  it('should call getReservationDetails and return reservation details', (id = 1) => {
    const Response = {
      total_rows: 1,
      results: [
        {
          'reserved_from': '2022-05-24T19:36:29.251698',
          'id': 1,
          'created_at': '2022-05-24T19:36:29.251698',
          'fixture': 'taf_seattle_lab-1.7-fixture1',
          'user_id': 1,
          'reserved_to': '2023-02-06T00:00:00',
          'reservation_type': true,
          'test_run_name': [],
          'user_name': 'Impinj',
        },
      ],
    };
    let actualResponse = {};
    service.getReservationDetails(id).subscribe((data) => {
      actualResponse = data;
    });
    const req = httpController.expectOne(`${url}/executor/reservation_details/${id}`);
    expect(req.request.method).toEqual('GET');

    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });
  it('should call getFixtureHistoryList and return an array of fixture history list', (start = 1, limit = 10, fixture_id = 'taf_seattle_lab-1.7-fixture1', sort_field = 'start_time', sort_order = 'asc') => {
    const Response = {
      'total_rows': 1,
      'results': [
        {
          'start_time': '2022-06-01 19:06:29.626284',
          'end_time': '2022-06-01T19:09:42.057801',
          'user': 'Impinj',
        },
      ],
    };
    let actualResponse = {};
    service
      .getFixtureHistoryList(start, limit, fixture_id, sort_field, sort_order)
      .subscribe((data: any) => {
        actualResponse = data;
      });
    const req = httpController.expectOne({
      method: 'GET',
      url: `${url}/reservation/fixture_history?start=${start}&limit=${limit}&fixture=${fixture_id}&sort_field=${sort_field}&sort_order=${sort_order}`,
    });
    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });
  it('should call getFixtureHistoryList and return fixture status details', (fixture_id = 'taf_seattle_lab-1.7-fixture1') => {
    const Response = {
      'available_until': null,
      'is_available': true,
      'fixture': 'taf seattle lab 1.7 fixture1',
      'available_to': true,
    };
    let actualResponse = {};
    service.getFixtureAvailabilityStatus(fixture_id).subscribe((data: any) => {
      actualResponse = data;
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: `${url}/reservation/fixture_availability/${fixture_id}`,
    });
    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });
});
