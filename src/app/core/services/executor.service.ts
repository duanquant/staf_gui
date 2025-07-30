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
    return this.http.get(`${environment.baseUrl}/staf_runner/profile_view`, {
      'params': {'profile_name': profile_name},
    });
  }
  getFixtureList() {
    return this.http.get(`${environment.baseUrl}/executor/api/fixtures_supported`);
  }
  getSupportedTest(fixtureId: any) {
    return this.http.get(`${environment.baseUrl}/executor/api/tests_supported`, {
      'params': {'fixture': fixtureId},
    });
  }
  getReader(testId: any, fixtureId: any) {
    return this.http.get(`${environment.baseUrl}/executor/api/readers`, {
      'params': {'test': testId, 'fixture': fixtureId},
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
    return this.http.get(`${environment.baseUrl}/executor/api/rf_modes`, {
      'params': {'test': testId, 'reader': readerId, 'region': regionId, 'fixture': fixtureId},
    });
  }
  getChannels(testId: any, readerId: any, regionId: any, fixtureId: any) {
    return this.http.get(`${environment.baseUrl}/executor/api/channels`, {
      'params': {'test': testId, 'reader': readerId, 'region': regionId, 'fixture': fixtureId},
    });
  }
  getPowers(testId: any, readerId: any, regionId: any, fixtureId: any) {
    return this.http.get(`${environment.baseUrl}/executor/api/tx_powers`, {
      'params': {'test': testId, 'reader': readerId, 'region': regionId, 'fixture': fixtureId},
    });
  }
  getBLF(testId: any, readerId: any, regionId: any, fixtureId: any) {
    return this.http.get(`${environment.baseUrl}/executor/api/blf_errors`, {
      'params': {'test': testId, 'reader': readerId, 'region': regionId, 'fixture': fixtureId},
    });
  }
  getTimes(testId: any, readerId: any, regionId: any, fixtureId: any) {
    return this.http.get(`${environment.baseUrl}/executor/api/t1_times`, {
      'params': {'test': testId, 'reader': readerId, 'region': regionId, 'fixture': fixtureId},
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
    return this.http.post(`${environment.baseUrl}/staf_runner/run`, payload);
  }
  setTestData(data: TestModel, test_overrides: any) {
    return {
      'test_type': data.supportedTestId,
      'blf_offset': this.formatMultiple('blf_offset', data.blfId),
      't1_time': this.formatMultiple('t1_time', data.timesId),
      'region': data.regionId,
      'rf_mode': this.formatMultiple('rf_mode', data.rfModeId),
      'channel': this.formatMultiple('channel', data.channelId),
      'fixture': data.fixtureId,
      'test_overrides': test_overrides,
      'test_overrides_raw_data': test_overrides,
      'test_run_name': data.runName,
      'tx_power': this.formatMultiple('tx_power', data.powerId),
      'fw_version': data.versionId,
      'comments': data.runComment ? data.runComment : '',
      'reader': data.readerId,
      'debug_mode': data.debug_mode,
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

  formatTestOverrides(form: FormGroup, list: any) {
    const arr: any = [];
    list.forEach((data: any) => {
      arr.push({
        key: data.key,
        value: form.controls[data.key].value,
        label: data.label,
      });
    });
    return arr;
  }

  isEmpty(arr: any) {
    if (arr.length && arr[0].items.length) {
      return arr;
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
    return this.http.post(`${environment.baseUrl}/staf_runner/test_suit`, data);
  }
  testSuiteLog(id: any) {
    return this.http.get(`${environment.baseUrl}/staf_runner/test_suit`, {
      'params': {'suit_id': id},
    });
  }
}
