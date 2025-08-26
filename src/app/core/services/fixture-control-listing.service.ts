import {DatePipe} from '@angular/common';
import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {environment} from 'src/environments/environment';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FixtureControlListingService {
  constructor(private http: HttpClient) {}

  getFixtureAvailabilityList() {
    return this.http.get(`${environment.baseUrl}/reservation/fixtures`);
  }
  
  getAllFixtures() {
    return this.http
      .get<{ data: any[] }>(`${environment.baseUrl}/admin/api/fixtures`)
      .pipe(map(resp => resp?.data ?? []));
  }

  getMyReservationList(
    start: number,
    limit: number,
    user_id: number,
    startDate: any = '',
    endDate: any = '',
    fixture_id = ''
  ) {
    if (startDate && endDate && fixture_id) {
      return this.http.get(`${environment.baseUrl}/executor/api/reservation_list`, {
        'params': {
          'start': start,
          'limit': limit,
          'user_id': user_id,
          'from_date': startDate,
          'to_date': endDate,
          'fixture': fixture_id,
        },
      });
    } else {
      return this.http.get(`${environment.baseUrl}/executor/api/reservation_list`, {
        'params': {'start': start, 'limit': limit, 'user_id': user_id},
      });
    }
  }
  getOtherReservationList(
    start: number,
    limit: number,
    startDate: any = '',
    endDate: any = '',
    fixture_id = ''
  ) {
    if (startDate && endDate && fixture_id) {
      return this.http.get(`${environment.baseUrl}/executor/api/reservation_list`, {
        'params': {
          'start': start,
          'limit': limit,
          'from_date': startDate,
          'to_date': endDate,
          'fixture': fixture_id,
        },
      });
    } else {
      return this.http.get(`${environment.baseUrl}/executor/api/reservation_list`, {
        'params': {'start': start, 'limit': limit},
      });
    }
  }
  getFutureReservationList(start: number, limit: number, user_id: number, fixture_id = '') {
    return this.http.get(`${environment.baseUrl}/executor/api/reservation_list`, {
      'params': {
        'start': start,
        'limit': limit,
        'user_id': user_id,
        'fixture': fixture_id,
      },
    });
  }
  releaseReservation(id: number, fromDate: any, newDate: any) {
    return this.http.put(`${environment.baseUrl}/executor/reservation/${id}`, {
      'reserved_from': fromDate,
      'reserved_to': newDate,
    });
  }
  deleteReservation(id: number) {
    return this.http.delete(`${environment.baseUrl}/executor/api/reservation/${id}`);
  }
  getReservationDetails(id: number) {
    return this.http.get(`${environment.baseUrl}/executor/api/reservation_details/${id}`);
  }
  getFixtureHistoryList(
    start: number,
    limit: number,
    fixture_id: string,
    sort_field: string,
    sort_order: string
  ) {
    if (sort_field) {
      return this.http.get(`${environment.baseUrl}/reservation/fixture_history`, {
        'params': {
          'start': start,
          'limit': limit,
          'fixture': fixture_id,
          sort_field: sort_field,
          sort_order: sort_order,
        },
      });
    } else {
      return this.http.get(`${environment.baseUrl}/reservation/fixture_history`, {
        'params': {
          'start': start,
          'limit': limit,
          'fixture': fixture_id,
        },
      });
    }
  }

  getFixtureAvailabilityStatus(fixture_id: string) {
    return this.http.get(`${environment.baseUrl}/reservation/fixture_availability/${fixture_id}`);
  }
}
