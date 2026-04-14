import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';

import { IonicModule } from '@ionic/angular';

import { KnowledgeDetailsPageRoutingModule } from './knowledge-details-routing.module';

import { KnowledgeDetailsPage } from './knowledge-details.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    KnowledgeDetailsPageRoutingModule,
    SharedModule
  ],
  declarations: [KnowledgeDetailsPage]
})
export class KnowledgeDetailsPageModule { }
