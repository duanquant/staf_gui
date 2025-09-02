import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import {environment} from 'src/environments/environment';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EditFixtureControlService {
  // private baseUrl = 'http://taf-staging-sd.impinj.com:8000';

  constructor(private http: HttpClient) {}


  getAllFixtures(): Observable<any[]> {
    return this.http.get<any[]>(`${environment.baseUrl}/admin/api/fixtures`);
  }

  getFixtureDetails(fixtureID: number): Observable<any> {
    return this.http.get<any>(`${environment.baseUrl}/admin/api/fixtures/${fixtureID}`);
  }

  getAllFixtureReaders(): Observable<any[]> {
    return this.http
      .get<{ data: any[] }>(`${environment.baseUrl}/admin/api/fixture_readers`)
      .pipe(map(resp => resp?.data ?? []));
  }

  updateFixtureReader(id: number, partial: any): Observable<any> {
    // update single fixture reader (IP / interferer flag etc.)
    return this.http.put<any>(`${environment.baseUrl}/admin/api/fixture_readers/${id}`, partial);
  }

  uploadTags(fixtureName: string, file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${environment.baseUrl}/${encodeURIComponent(fixtureName)}/upload-tags`, formData);
  }

  getAllFixtureReaderSwitches(): Observable<any[]> {
    return this.http
      .get<{ data: any[] }>(`${environment.baseUrl}/admin/api/fixture_reader_switches`)
      .pipe(map(resp => resp?.data ?? []));
  }

  getFixtureReaderSwitchPath(): Observable<any[]> {
    return this.http
      .get<{ data: any[] }>(`${environment.baseUrl}/admin/api/fixture_reader_switch_paths`)
      .pipe(map(resp => resp?.data ?? []));
  }

  // get port --> reader assignments for a specific switch
  getFixtureReaderSwitchPaths(readerSwitchId: number): Observable<any[]> {
    const params = new HttpParams().set('reader_switch_id', String(readerSwitchId));
    return this.http
      .get<{ data: any[] }>(`${environment.baseUrl}/admin/api/fixture_reader_switch_paths`, { params })
      .pipe(map(r => r?.data ?? []));
  }

  // update switch fields like IP
  updateFixtureReaderSwitch(id: number, partial: any): Observable<any> {
    return this.http.put(`${environment.baseUrl}/admin/api/fixture_reader_switches/${id}`, partial);
  }

  // upsert a single port mapping (adjust when backend endpoint is ready)
  upsertSwitchPath(readerSwitchId: number, body: { port: number; reader_id: number | null }) {
    // if backend exposes a dedicated endpoint, swap this URL
    return this.http.put(
      `${environment.baseUrl}/admin/api/fixture_reader_switch_paths/${readerSwitchId}`,
      body
    );
  }

  // API does not exist yet
  getRFSwitchType(): Observable<any[]> {
    return this.http
      .get<{ data: any[] }>(`${environment.baseUrl}/admin/api/fixture_reader_switches`) // fix this
      .pipe(map(resp => resp?.data ?? []));
  }
}
