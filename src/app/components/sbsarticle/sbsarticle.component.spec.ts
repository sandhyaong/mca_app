import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SbsarticleComponent } from './sbsarticle.component';

describe('SbsarticleComponent', () => {
  let component: SbsarticleComponent;
  let fixture: ComponentFixture<SbsarticleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SbsarticleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SbsarticleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
