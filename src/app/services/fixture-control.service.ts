import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FixtureControlService {
  private baseUrl = 'http://taf-staging-sd.impinj.com:8006';

  constructor(private http: HttpClient) {}

  getAllFixtures(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/fixtures`);
  }

  getReaders(fixtureID: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/admin/api/fixture_readers/${fixtureID}`);
    // return this.http.get(`${this.baseUrl}/${encodeURIComponent(fixtureName)}/readers`);
  }

  getFixtureDetails(fixtureID: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/admin/api/fixtures/${fixtureID}`);
  }

  updateReaderIP(readerId: string, ip: string): Observable<any> {
    return this.http.put(`${this.baseUrl}/readers/${readerId}`, { ip });
  }

  uploadTags(fixtureName: string, file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.baseUrl}/${encodeURIComponent(fixtureName)}/upload-tags`, formData);
  }

  // will add more methods later
}
