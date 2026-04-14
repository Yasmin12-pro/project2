import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PostKnowledgePage } from './post-knowledge.page';

describe('PostKnowledgePage', () => {
  let component: PostKnowledgePage;
  let fixture: ComponentFixture<PostKnowledgePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PostKnowledgePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
