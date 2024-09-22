import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppointmentsDecoratorComponent } from './appointments-decorator.component';

describe('AppointmentsDecoratorComponent', () => {
  let component: AppointmentsDecoratorComponent;
  let fixture: ComponentFixture<AppointmentsDecoratorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AppointmentsDecoratorComponent]
    });
    fixture = TestBed.createComponent(AppointmentsDecoratorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
