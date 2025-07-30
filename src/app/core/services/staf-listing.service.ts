import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {environment} from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class StafListingService {
  constructor(private http: HttpClient) {}

  getPendingList(start: number, limit: number) {
    return this.http.get(`${environment.baseUrl}/executor/api/tests`, {
      'params': {'start': start, 'limit': limit, 'status': 'PENDING'},
    });
  }
  getCurrentList(start: number, limit: number) {
    return this.http.get(`${environment.baseUrl}/executor/api/tests`, {
      'params': {'start': start, 'limit': limit, 'status': 'PROGRESS'},
    });
  }
  getCompletedList(start: number, limit: number, sort_field: string, sort_order: string) {
    if (sort_field) {
      return this.http.get(`${environment.baseUrl}/executor/api/tests`, {
        'params': {
          'start': start,
          'limit': limit,
          'status': 'COMPLETED',
          sort_field: sort_field,
          sort_order: sort_order,
        },
      });
    } else {
      return this.http.get(`${environment.baseUrl}/executor/api/tests`, {
        'params': {
          'start': start,
          'limit': limit,
          'status': 'COMPLETED',
        },
      });
    }
  }
  getFailedStoppedList(start: number, limit: number, sort_field: string, sort_order: string) {
    if (sort_field) {
      return this.http.get(`${environment.baseUrl}/executor/api/tests`, {
        'params': {
          'start': start,
          'limit': limit,
          'status': 'FAILED,STOP',
          sort_field: sort_field,
          sort_order: sort_order,
        },
      });
    } else {
      return this.http.get(`${environment.baseUrl}/executor/api/tests`, {
        'params': {
          'start': start,
          'limit': limit,
          'status': 'FAILED,STOP',
        },
      });
    }
  }
  getProfileList(start: number, limit: number, user_id: number, sort_field:string, sort_order:string) {
    if(sort_field)
      return this.http.get(`${environment.baseUrl}/taf_runner/test_profile`, {
        'params': {'start': start, 'limit': limit, 'user_id': user_id, sort_field: sort_field, sort_order: sort_order},
      });
    else
      return this.http.get(`${environment.baseUrl}/taf_runner/test_profile`, {
        'params': {'start': start, 'limit': limit, 'user_id': user_id}
      });
  }
  deleteProfile(profile_name: string) {
    return this.http.delete(`${environment.baseUrl}/executor/profile_delete/${profile_name}`);
  }

}
