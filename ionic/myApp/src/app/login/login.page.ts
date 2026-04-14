import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Api } from '../services/api';
import { ToastController } from '@ionic/angular';

@Component({
  standalone: false,
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {

  email = '';
  password = '';

  constructor(
    private api: Api,
    private router: Router,
    private toastCtrl: ToastController
  ) { }

  ngOnInit() { }

  async showToast(message: string, color: string = 'success') {
    const toast = await this.toastCtrl.create({
      message: message,
      duration: 2000,
      position: 'top',
      color: color
    });
    await toast.present();
  }

  login() {

    if (!this.email || !this.password) {
      this.showToast('Please enter email & password ❗', 'warning');
      return;
    }

    const data = {
      email: this.email,
      password: this.password
    };

    this.api.login(data).subscribe(
      (res: any) => {

        if (res.status === 'success') {
          sessionStorage.setItem(this.email, this.password);
          console.log(this.email, this.password);

          this.showToast('Login successfully ✅', 'success');

          this.router.navigate(['/post-knowledge']);
        } else {
          this.showToast('Invalid email or password ❌', 'danger');
        }

      },
      (error) => {
        console.error(error);
        this.showToast('Server error ⚠️ Try again', 'warning');
      }
    );
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
  pageTitle = "Login";
}
