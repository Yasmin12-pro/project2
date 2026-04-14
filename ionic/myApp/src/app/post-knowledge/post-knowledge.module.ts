import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';

import { IonicModule } from '@ionic/angular';

import { PostKnowledgePageRoutingModule } from './post-knowledge-routing.module';

import { PostKnowledgePage } from './post-knowledge.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PostKnowledgePageRoutingModule,
    SharedModule
  ],
  declarations: [PostKnowledgePage]
})
export class PostKnowledgePageModule { }
