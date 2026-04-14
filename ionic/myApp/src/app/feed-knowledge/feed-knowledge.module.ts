import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';

import { IonicModule } from '@ionic/angular';

import { FeedKnowledgePageRoutingModule } from './feed-knowledge-routing.module';

import { FeedKnowledgePage } from './feed-knowledge.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FeedKnowledgePageRoutingModule,
    SharedModule
  ],
  declarations: [FeedKnowledgePage]
})
export class FeedKnowledgePageModule { }
