import { TestBed } from '@angular/core/testing';

import { JobRestaurantService } from './job-restaurant.service';

describe('JobRestaurantService', () => {
  let service: JobRestaurantService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(JobRestaurantService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
