import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LayoutRLComponent } from './layout-rl.component';

describe('LayoutRLComponent', () => {
  let component: LayoutRLComponent;
  let fixture: ComponentFixture<LayoutRLComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LayoutRLComponent]
    });
    fixture = TestBed.createComponent(LayoutRLComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
