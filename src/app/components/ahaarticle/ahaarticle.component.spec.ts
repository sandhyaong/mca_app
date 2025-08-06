import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AhaarticleComponent } from './ahaarticle.component';

describe('AhaarticleComponent', () => {
  let component: AhaarticleComponent;
  let fixture: ComponentFixture<AhaarticleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AhaarticleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AhaarticleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
