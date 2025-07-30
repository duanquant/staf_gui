import {HttpClientTestingModule, HttpTestingController} from '@angular/common/http/testing';
import {TestBed} from '@angular/core/testing';
import {environment} from 'src/environments/environment';
import {RouterTestingModule} from '@angular/router/testing';

import {ExecutorService} from './executor.service';
import {HttpClientModule} from '@angular/common/http';

describe('ExecutorService', () => {
  let service: ExecutorService;
  let httpController: HttpTestingController;
  const url = environment.baseUrl;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, HttpClientModule, RouterTestingModule],
    });
    service = TestBed.inject(ExecutorService);
    httpController = TestBed.inject(HttpTestingController);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
