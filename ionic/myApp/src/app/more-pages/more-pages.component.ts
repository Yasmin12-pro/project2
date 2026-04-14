import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { PopoverController } from '@ionic/angular';

@Component({
  standalone: false,
  selector: 'app-more-pages',
  templateUrl: './more-pages.component.html',
})
export class MorePagesComponent {

  @Input() pages: any[] = [];

  constructor(private router: Router, private popoverCtrl: PopoverController) { }

  goToPage(route: string) {
    this.popoverCtrl.dismiss();
    this.router.navigate([route]);
  }
}