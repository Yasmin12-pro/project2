import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KnowledgeDetailsPage } from './knowledge-details.page';

describe('KnowledgeDetailsPage', () => {
  let component: KnowledgeDetailsPage;
  let fixture: ComponentFixture<KnowledgeDetailsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(KnowledgeDetailsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
