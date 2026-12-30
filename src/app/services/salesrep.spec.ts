import { TestBed } from '@angular/core/testing';

import { Salesrep } from './salesrep';

describe('Salesrep', () => {
  let service: Salesrep;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Salesrep);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
