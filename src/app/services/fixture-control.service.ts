import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FixtureControlService {
  private baseUrl = 'http://taf-staging-sd.impinj.com:8006';

  constructor(private http: HttpClient) {}


  getAllFixtures(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/fixtures`);
  }

  getFixtureDetails(fixtureID: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/admin/api/fixtures/${fixtureID}`);
  }

  getAllFixtureReaders(): Observable<any[]> {
    return this.http
      .get<{ data: any[] }>(`${this.baseUrl}/admin/api/fixture_readers`)
      .pipe(map(resp => resp?.data ?? []));
  }

  updateFixtureReader(id: number, partial: any): Observable<any> {
    // update single fixture reader (IP / interferer flag etc.)
    return this.http.put<any>(`${this.baseUrl}/admin/api/fixture_readers/${id}`, partial);
  }

  getSupportedTests(name: string): Observable<any[]> {
    const params = new HttpParams().set('fixture', name);
    return this.http.get<any[]>('/executor/api/tests_supported', { params }).pipe(
      map((groups: any[]) => {
        // groups is typically [{ id, value, items: [{ key,label,description }, ...] }, ...]
        // flatten to an array of labels, adjust as you prefer
        const tests: string[] = [];
        (groups || []).forEach(g => (g.items || []).forEach((it: any) => tests.push(it.label)));
        return tests;
      })
    );
  }

  uploadTags(fixtureName: string, file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.baseUrl}/${encodeURIComponent(fixtureName)}/upload-tags`, formData);
  }
}
