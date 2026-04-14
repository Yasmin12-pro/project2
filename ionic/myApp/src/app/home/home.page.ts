import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  standalone: false,
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage implements OnInit {

  pageTitle = "Knowledge Trading System";

  constructor(private router: Router) { }

  ngOnInit() {

    const user = sessionStorage.getItem('user');
    if (user) {

      this.router.navigate(['/profile-view']);
    }
  }


  goRegister() {
    console.log('Register Button Clicked');
    this.router.navigate(['/register']);
  }


  goLogin() {
    console.log('Login Button Clicked');
    this.router.navigate(['/login']);
  }

}