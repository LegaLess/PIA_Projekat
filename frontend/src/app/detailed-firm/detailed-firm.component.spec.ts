import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailedFirmComponent } from './detailed-firm.component';

describe('DetailedFirmComponent', () => {
  let component: DetailedFirmComponent;
  let fixture: ComponentFixture<DetailedFirmComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DetailedFirmComponent]
    });
    fixture = TestBed.createComponent(DetailedFirmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
