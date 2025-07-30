import {HttpClientTestingModule, HttpTestingController} from '@angular/common/http/testing';
import {TestBed} from '@angular/core/testing';
import {environment} from 'src/environments/environment';
import {TestListViewModel} from '../models/TestListViewModel';

import {StafListingService} from './staf-listing.service';

describe('StafListingService', () => {
  let service: StafListingService;
  let httpController: HttpTestingController;
  const url = environment.baseUrl;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    service = TestBed.inject(StafListingService);
    httpController = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  it('should call getPendingList and return an array of test list', (start = 1, limit = 10) => {
    const Response = {
      total_rows: 5,
      results: [{test_run_name: 'test1'}],
    };
    let actualResponse: TestListViewModel = {};
    service.getPendingList(start, limit).subscribe((data: TestListViewModel) => {
      actualResponse = data;
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: `${url}/executor/api/tests?start=${start}&limit=${limit}&status=PENDING`,
    });
    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });
  it('should call getCurrentList and return an array of test list', (start = 1, limit = 10) => {
    const Response = {
      total_rows: 1,
      results: [{test_run_name: 'test1'}],
    };
    let actualResponse: TestListViewModel = {};
    service.getCurrentList(start, limit).subscribe((data: TestListViewModel) => {
      actualResponse = data;
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: `${url}/executor/api/tests?start=${start}&limit=${limit}&status=PROGRESS`,
    });
    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });
  it('should call getCompletedList and return an array of test list', (start = 1, limit = 10, sort_field= "user", sort_order= "asc") => {
    const Response = {
      total_rows: 10,
      results: [{test_run_name: 'test1'}],
    };
    let actualResponse: TestListViewModel = {};
    service.getCompletedList(start, limit, sort_field, sort_order).subscribe((data: TestListViewModel) => {
      actualResponse = data;
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: `${url}/executor/api/tests?start=${start}&limit=${limit}&status=COMPLETED&sort_field=${sort_field}&sort_order=${sort_order}`,
    });
    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });
  it('should call getCompletedList and return an array of test list', (start = 1, limit = 10, sort_field= "", sort_order= "") => {
    const Response = {
      total_rows: 10,
      results: [{test_run_name: 'test1'}],
    };
    let actualResponse: TestListViewModel = {};
    service.getCompletedList(start, limit, sort_field, sort_order).subscribe((data: TestListViewModel) => {
      actualResponse = data;
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: `${url}/executor/api/tests?start=${start}&limit=${limit}&status=COMPLETED`,
    });
    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });
  it('should call getFailedStoppedList and return an array of test list', (start = 1, limit = 10, sort_field= "user", sort_order= "asc") => {
    const Response = {
      total_rows: 10,
      results: [{test_run_name: 'test1'}],
    };
    let actualResponse: TestListViewModel = {};
    service.getFailedStoppedList(start, limit, sort_field, sort_order).subscribe((data: TestListViewModel) => {
      actualResponse = data;
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: `${url}/executor/api/tests?start=${start}&limit=${limit}&status=FAILED,STOP&sort_field=${sort_field}&sort_order=${sort_order}`,
    });
    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });
  it('should call getFailedStoppedList and return an array of test list', (start = 1, limit = 10, sort_field= "", sort_order= "") => {
    const Response = {
      total_rows: 10,
      results: [{test_run_name: 'test1'}],
    };
    let actualResponse: TestListViewModel = {};
    service.getFailedStoppedList(start, limit, sort_field, sort_order).subscribe((data: TestListViewModel) => {
      actualResponse = data;
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: `${url}/executor/api/tests?start=${start}&limit=${limit}&status=FAILED,STOP`,
    });
    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });
  it('should call getProfileList and return an array of test list', (start = 1, limit = 10, user_id = 1, sort_field= "profile_name", sort_order= "asc") => {
    const Response = {
      total_rows: 10,
      results: [{fixture_name:"Fixture1", profile_name: 'test1'}],
    };
    let actualResponse: any = {};
    service.getProfileList(start, limit, user_id, sort_field, sort_order).subscribe((data: any) => {
      actualResponse = data;
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: `${url}/taf_runner/test_profile?start=${start}&limit=${limit}&user_id=${user_id}&sort_field=${sort_field}&sort_order=${sort_order}`,
    });
    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });
  it('should call getProfileList and return an array of test list', (start = 1, limit = 10, user_id = 1, sort_field= "", sort_order= "") => {
    const Response = {
      total_rows: 10,
      results: [{fixture_name:"Fixture1", profile_name: 'test1'}],
    };
    let actualResponse: any = {};
    service.getProfileList(start, limit, user_id, sort_field, sort_order).subscribe((data: any) => {
      actualResponse = data;
    });
    const req = httpController.expectOne({
      method: 'GET',
      url: `${url}/taf_runner/test_profile?start=${start}&limit=${limit}&user_id=${user_id}`,
    });
    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });
  it('should call deleteProfile and delete', (profile_name = "profile_name") => {
    const Response = {
      'message': 'Deleted',
    };
    let actualResponse = {};
    service.deleteProfile(profile_name).subscribe((data) => {
      actualResponse = data;
    });
    const req = httpController.expectOne(`${url}/executor/profile_delete/${profile_name}`);
    expect(req.request.method).toEqual('DELETE');

    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });
});
