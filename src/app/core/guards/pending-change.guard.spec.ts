import { HttpClientModule } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { PendingChangeGuard } from './pending-change.guard';

describe('PendingChangeGuard', () => {
  let guard: PendingChangeGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientModule, RouterTestingModule],
    });
    guard = TestBed.inject(PendingChangeGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
