import { TestBed } from '@angular/core/testing';

import { FixtureControlService } from './fixture-control.service';

describe('FixtureService', () => {
  let service: FixtureControlService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FixtureControlService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
