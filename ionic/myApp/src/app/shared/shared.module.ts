import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

import { NavigationButtonsComponent } from '../navigation-buttons/navigation-buttons.component';
import { NavigationBarComponent } from '../navigation-bar/navigation-bar.component';
import { MorePagesComponent } from '../more-pages/more-pages.component';

@NgModule({
  declarations: [
    NavigationButtonsComponent,
    NavigationBarComponent,
    MorePagesComponent
  ],
  imports: [
    CommonModule,
    IonicModule
  ],
  exports: [
    NavigationButtonsComponent,
    NavigationBarComponent,
    MorePagesComponent
  ]
})
export class SharedModule { }