import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InternalAnalysisComponent } from './internal-analysis.component';

describe('InternalAnalysisComponent', () => {
  let component: InternalAnalysisComponent;
  let fixture: ComponentFixture<InternalAnalysisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InternalAnalysisComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InternalAnalysisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
