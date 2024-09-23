import { TestBed } from '@angular/core/testing';

import { DeclinedUserService } from './declined-user.service';

describe('DeclinedUserService', () => {
  let service: DeclinedUserService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DeclinedUserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
