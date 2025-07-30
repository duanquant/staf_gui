import {HttpClientTestingModule, HttpTestingController} from '@angular/common/http/testing';
import {TestBed} from '@angular/core/testing';
import {environment} from 'src/environments/environment';

import { ReservationService } from './reservation.service';

describe('ReservationService', () => {
  let service: ReservationService;
  let httpController: HttpTestingController;
  const url = environment.baseUrl;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    httpController = TestBed.inject(HttpTestingController);
    service = TestBed.inject(ReservationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  it('should call addEvent and return fixture status details', (event = {"reserved_from":"2022-06-17 06:05:00","fixture":"taf_seattle_lab-1.7-fixture1","user_id":1,"reserved_to":"2022-06-17 06:10:00","reservation_type":false}) => {
    const Response = {
      "data": {
          "reserved_from": "2022-06-17T06:05:00",
          "created_at": null,
          "id": 71,
          "reservation_type": false,
          "reserved_to": "2022-06-17T06:10:00",
          "fixture": "taf_seattle_lab-1.7-fixture1",
          "user_id": 1
      }
    };
    let actualResponse = {};
    service.addEvent(event).subscribe((data: any) => {
      actualResponse = data;
    });
    const req = httpController.expectOne(`${url}/executor/reservation`);
    expect(req.request.method).toEqual('POST');
    expect(req.request.body).toEqual(event);

    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });
  it('should call updateEvent and change reservation', (event={"id":1,"start":"2022-06-17 06:15:00","end":"2022-06-17 06:20:00"}) => {
    const Response = {
      "data": {
          "reserved_from": "2022-06-17T06:15:00",
          "created_at": null,
          "id": 43,
          "reservation_type": false,
          "reserved_to": "2022-06-17T06:20:00",
          "fixture": "taf_seattle_lab-1.7-fixture1",
          "user_id": 1
      }
    }
    let actualResponse = {};
    service.updateEvent(event).subscribe((data) => {
      actualResponse = data;
    });
    const req = httpController.expectOne(`${url}/executor/reservation/${event.id}`);
    expect(req.request.method).toEqual('PUT');
    expect(req.request.body).toEqual({'reserved_from': event.start,'reserved_to': event.end});

    req.flush(Response);
    httpController.verify();

    expect(actualResponse).toEqual(Response);
  });
});
