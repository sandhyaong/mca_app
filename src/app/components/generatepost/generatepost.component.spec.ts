import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeneratepostComponent } from './generatepost.component';

describe('GeneratepostComponent', () => {
  let component: GeneratepostComponent;
  let fixture: ComponentFixture<GeneratepostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GeneratepostComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GeneratepostComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
