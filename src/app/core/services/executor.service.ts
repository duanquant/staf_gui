import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {of} from 'rxjs';
import {environment} from 'src/environments/environment';
import {TestModel} from '../models/TestModel';

@Injectable({
  providedIn: 'root',
})
export class ExecutorService {
  constructor(private http: HttpClient) {}

  getProfileDetails(profile_name: string) {
    return this.http.get(`${environment.baseUrl}/taf_runner/profile_view`, {
      'params': {'profile_name': profile_name},
    });
  }
  getFixtureList() {
    return this.http.get(`${environment.baseUrl}/admin/api/fixtures`);
  }
  getSupportedTest(fixtureId: any) {
    return this.http.get(`${environment.baseUrl}/executor/api/tests_supported`, {
      'params': {'fixture': fixtureId},
    });
  }
  getReader(testId: any, fixtureId: any) {
    return this.http.get(`${environment.baseUrl}/admin/api/fixture_readers`, {
      'params': {'filter_params': JSON.stringify({'region_id': testId, 'fixture_id': fixtureId})},
    });
  }
  getRegion(testId: any, readerId: any, fixtureId: any) {
    return this.http.get(`${environment.baseUrl}/executor/api/regions`, {
      'params': {'test': testId, 'reader': readerId, 'fixture': fixtureId},
    });
  }
  getRunName(data: any) {
    return this.http.get(`${environment.baseUrl}/executor/api/auto_populate`, {'params': data});
  }
  validateName(nameObj: any) {
    return this.http.get(`${environment.baseUrl}/executor/api/validate_name`, {'params': nameObj});
  }
  getRFModes(testId: any, readerId: any, regionId: any, fixtureId: any) {
    return this.http.get(`${environment.baseUrl}/executor/api/reader_modes`, {
      'params': {'filter_params': JSON.stringify({'test': testId, 'readers': readerId, 'regions': regionId, 'fixture': fixtureId})},
    });
  }
  getChannels(testId: any, readerId: any, regionId: any, fixtureId: any) {
    return this.http.get(`${environment.baseUrl}/executor/api/channels`, {
      'params': {'filter_params': JSON.stringify({'test': testId, 'readers': readerId, 'region_id': regionId, 'fixture': fixtureId})},
    });
  }
  getPowers(testId: any, readerId: any, regionId: any, fixtureId: any) {
    return this.http.get(`${environment.baseUrl}/executor/api/tx_powers`, {
      'params': {'filter_params': JSON.stringify({'test': testId, 'readers': readerId, 'regions': regionId, 'fixture': fixtureId})},
    });
  }
  getBLF(testId: any, readerId: any, regionId: any, fixtureId: any) {
    return this.http.get(`${environment.baseUrl}/executor/api/blf_errors`, {
      'params': {'filter_params': JSON.stringify({'test': testId, 'readers': readerId, 'regions': regionId, 'fixture': fixtureId})},
    });
  }
  getTimes(testId: any, readerId: any, regionId: any, fixtureId: any) {
    return this.http.get(`${environment.baseUrl}/executor/api/t1_times`, {
      'params': {'filter_params': JSON.stringify({'test': testId, 'readers': readerId, 'regions': regionId, 'fixture': fixtureId})},
    });
  }
  getVersion(testId: any, readerId: any, regionId: any, fixtureId: any) {
    return this.http.get(`${environment.baseUrl}/executor/api/fw_versions`, {
      'params': {'test': testId, 'reader': readerId, 'region': regionId, 'fixture': fixtureId},
    });
  }
  getTestDefualt(test_type: string) {
    return this.http.get(`${environment.baseUrl}/executor/api/test_overrides/${test_type}`);
  }
  createRun(testData: TestModel, test_overrides: any) {
    const payload = this.setTestData(testData, test_overrides);
    return this.http.post(`${environment.baseUrl}/taf_runner/run`, payload);
  }
  setTestData(data: TestModel, test_overrides: any) {
    return {
      'test_type': data.supportedTestId,
      'test_type_name': data.supportedTestName,
      'region': data.regionId,
      'region_name': data.regionName,
      'fixture': data.fixtureId,
      'fixture_name': data.fixtureName,
      'test_data': data,
      'test_run_name': data.runName,
      'additional_info': data.runComment ? data.runComment : '',
      'is_saved': data.is_saved,
      'profile_name': data.profile_name,
      'reservation_id': data.reservationId,
    };
  }
  validateProfileName(nameObj: any) {
    return this.http.get(`${environment.baseUrl}/executor/api/validate_profile_name`, {
      'params': nameObj,
    });
  }
  formatMultiple(key: string, data: any) {
    const arr: any = [];
    if (data) {
      data.forEach((val: any) => {
        arr.push({
          [key]: val,
        });
      });
    }
    return arr;
  }

  isEmpty(arr: any) {
    if (arr.data && arr.data.length) {
      return arr.data;
    } else {
      return null;
    }
  }
  getTestSuiteList(testId: any, readerId: any, regionId: any) {
    return this.http.get(`${environment.baseUrl}/executor/api/test_suits`, {
      'params': {'test': testId, 'reader': readerId, 'region': regionId},
    });
  }
  getSubTestSuiteList(testId: any, readerId: any, regionId: any, testSuiteId: any) {
    return this.http.get(`${environment.baseUrl}/executor/api/sub_test_suits`, {
      'params': {'test': testId, 'reader': readerId, 'region': regionId, 'test_suite': testSuiteId},
    });
  }
  testSuiteRun(data: any) {
    return this.http.post(`${environment.baseUrl}/taf_runner/test_suit`, data);
  }
  testSuiteLog(id: any) {
    return this.http.get(`${environment.baseUrl}/taf_runner/test_suit`, {
      'params': {'suit_id': id},
    });
  }
}
