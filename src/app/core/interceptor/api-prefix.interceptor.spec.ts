import { HttpClientModule } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';

import { ApiPrefixInterceptor } from './api-prefix.interceptor';

describe('ApiPrefixInterceptor', () => {
  beforeEach(() => TestBed.configureTestingModule({
    imports: [HttpClientModule, RouterTestingModule],
    providers: [
      ApiPrefixInterceptor
      ]
  }));

  it('should be created', () => {
    const interceptor: ApiPrefixInterceptor = TestBed.inject(ApiPrefixInterceptor);
    expect(interceptor).toBeTruthy();
  });
});
