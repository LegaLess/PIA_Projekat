import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaintenanceDecoratorComponent } from './maintenance-decorator.component';

describe('MaintenanceDecoratorComponent', () => {
  let component: MaintenanceDecoratorComponent;
  let fixture: ComponentFixture<MaintenanceDecoratorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MaintenanceDecoratorComponent]
    });
    fixture = TestBed.createComponent(MaintenanceDecoratorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
