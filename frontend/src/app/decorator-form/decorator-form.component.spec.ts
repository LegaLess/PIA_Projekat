import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DecoratorFormComponent } from './decorator-form.component';

describe('DecoratorFormComponent', () => {
  let component: DecoratorFormComponent;
  let fixture: ComponentFixture<DecoratorFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DecoratorFormComponent]
    });
    fixture = TestBed.createComponent(DecoratorFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
