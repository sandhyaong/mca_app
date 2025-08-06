import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApiCredentialComponent } from './api-credential.component';

describe('ApiCredentialComponent', () => {
  let component: ApiCredentialComponent;
  let fixture: ComponentFixture<ApiCredentialComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApiCredentialComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApiCredentialComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
