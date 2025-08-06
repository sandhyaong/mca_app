import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewTemplatePostComponent } from './view-template-post.component';

describe('ViewTemplatePostComponent', () => {
  let component: ViewTemplatePostComponent;
  let fixture: ComponentFixture<ViewTemplatePostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewTemplatePostComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewTemplatePostComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
