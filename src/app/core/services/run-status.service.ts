import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {environment} from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class RunStatusService {
  constructor(private http: HttpClient) {}

  getRunStatus(test_run_name: string) {
    return this.http.get(`${environment.baseUrl}/executor/api/run_status/${test_run_name}`);
  }
  getTestStatus(test_run_name: string) {
    return this.http.get(`${environment.baseUrl}/executor/api/tests/${test_run_name}`);
  }
  getTestRunLog(test_run_name: string) {
    return this.http.get(`${environment.baseUrl}/executor/api/test_details/${test_run_name}`);
  }
  stopTestRun(test_id: number) {
    return this.http.post(`${environment.baseUrl}/taf_runner/cancel_run/${test_id}`, null);
  }
  getReservationList(reservation_id: number) {
    return this.http.get(`${environment.baseUrl}/executor/api/reservation/${reservation_id}`);
  }
  getReservationListDetails(reservation_id: number) {
    console.log("Fetching reservation details for ID:", reservation_id);
    return this.http.get(`${environment.baseUrl}/executor/api/reservation/${reservation_id}`);
  }
}
