import { TestBed } from '@angular/core/testing';

import { EditFixtureControlService } from './edit-fixture-control.service';

describe('FixtureService', () => {
  let service: EditFixtureControlService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EditFixtureControlService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
