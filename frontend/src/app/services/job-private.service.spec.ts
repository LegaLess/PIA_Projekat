import { TestBed } from '@angular/core/testing';

import { JobPrivateService } from './job-private.service';

describe('JobPrivateService', () => {
  let service: JobPrivateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(JobPrivateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
