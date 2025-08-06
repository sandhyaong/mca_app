import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditTemplatePostComponent } from './edit-template-post.component';

describe('EditTemplatePostComponent', () => {
  let component: EditTemplatePostComponent;
  let fixture: ComponentFixture<EditTemplatePostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditTemplatePostComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditTemplatePostComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
