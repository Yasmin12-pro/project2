import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { FeedKnowledgePage } from './feed-knowledge.page';

const routes: Routes = [
  {
    path: '',
    component: FeedKnowledgePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FeedKnowledgePageRoutingModule {}
