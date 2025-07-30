import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EventInput } from '@fullcalendar/angular';
import { take } from 'rxjs';
import { environment } from 'src/environments/environment';

  @Injectable({
    providedIn: 'root',
  })
export class ReservationService {

  events:EventInput[]=[];
  constructor(private http: HttpClient) {}
  
  addEvent(event:any) {
    return this.http.post(`${environment.baseUrl}/executor/reservation`, event);
  }
  updateEvent(event:any) {
    return this.http.put(`${environment.baseUrl}/executor/reservation/${event.id}`, {
      'reserved_from': event.start,
      'reserved_to': event.end,
    });
  }
}