import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { KnowledgeDetailsPage } from './knowledge-details.page';

const routes: Routes = [
  {
    path: '',
    component: KnowledgeDetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class KnowledgeDetailsPageRoutingModule {}
