import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  standalone: false,
  selector: 'app-navigation-bar',
  templateUrl: './navigation-bar.component.html',
  styleUrls: ['./navigation-bar.component.scss']
})
export class NavigationBarComponent {

  showMenu = false;
  showSettings = false;
  showMorePages = false;

  aboutOpen = false;
  helpOpen = false;

  pageTitle = "Knowledge Trading System";

  constructor(private router: Router) { }

  toggleMenu() {
    this.showMenu = !this.showMenu;
  }

  toggleSettings() {
    this.showSettings = !this.showSettings;
  }

  toggleMorePages() {
    this.showMorePages = !this.showMorePages;
  }

  pages = [
    { name: 'Login', route: '/login' },
    { name: 'Register', route: '/register' },
    { name: 'Post Knowledge', route: '/post-knowledge' },
    { name: 'Feed Knowledge', route: '/feed-knowledge' },
    { name: 'Knowledge Details', route: '/knowledge-details' },
    { name: 'Profile View', route: '/profile-view' }
  ];

  navigateHome() {
    this.router.navigate(['/home']);
    this.showMenu = true;
  }

  navigateProfile() {
    this.router.navigate(['/profile']);
    this.showMenu = true;
  }

  logout() {
    alert('logged out');
    console.log("Logout clicked");
  }

  goPage(page: string) {
    this.router.navigate(['/' + page]);
  }

  showAbout() {
    this.aboutOpen = true;
  }

  showHelp() {
    this.helpOpen = true;
  }

  closePopup() {
    this.aboutOpen = false;
    this.helpOpen = false;
  }

  @Input() title: String = '';
}