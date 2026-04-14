import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeedKnowledgePage } from './feed-knowledge.page';

describe('FeedKnowledgePage', () => {
  let component: FeedKnowledgePage;
  let fixture: ComponentFixture<FeedKnowledgePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(FeedKnowledgePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
