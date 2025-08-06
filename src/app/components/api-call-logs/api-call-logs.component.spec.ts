import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApiCallLogsComponent } from './api-call-logs.component';

describe('ApiCallLogsComponent', () => {
  let component: ApiCallLogsComponent;
  let fixture: ComponentFixture<ApiCallLogsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApiCallLogsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApiCallLogsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
