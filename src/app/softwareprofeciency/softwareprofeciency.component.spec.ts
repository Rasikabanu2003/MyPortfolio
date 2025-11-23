import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoftwareprofeciencyComponent } from './softwareprofeciency.component';

describe('SoftwareprofeciencyComponent', () => {
  let component: SoftwareprofeciencyComponent;
  let fixture: ComponentFixture<SoftwareprofeciencyComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SoftwareprofeciencyComponent]
    });
    fixture = TestBed.createComponent(SoftwareprofeciencyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
