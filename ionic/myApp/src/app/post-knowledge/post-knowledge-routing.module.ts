import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PostKnowledgePage } from './post-knowledge.page';

const routes: Routes = [
  {
    path: '',
    component: PostKnowledgePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PostKnowledgePageRoutingModule {}
