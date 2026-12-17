import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SalesReps } from './sales-reps';

describe('SalesReps', () => {
  let component: SalesReps;
  let fixture: ComponentFixture<SalesReps>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SalesReps]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SalesReps);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
