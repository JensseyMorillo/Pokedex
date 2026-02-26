import { TestBed } from '@angular/core/testing';

import { ProbandoservicioService } from './probandoservicio.service';

describe('ProbandoservicioService', () => {
  let service: ProbandoservicioService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProbandoservicioService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
