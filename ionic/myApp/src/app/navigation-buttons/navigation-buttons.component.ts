import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  standalone: false,
  selector: 'app-navigation-buttons',
  templateUrl: './navigation-buttons.component.html'
})
export class NavigationButtonsComponent {

  @Input() nextPage: string = '';
  @Input() itemId: any;

  constructor(
    private router: Router,
    private location: Location
  ) { }

  goBack() {
    this.location.back();
  }

  goNext() {
    if (this.itemId) {
      this.router.navigate([this.nextPage, this.itemId]);
    } else {
      this.router.navigate([this.nextPage]);
    }
  }

}