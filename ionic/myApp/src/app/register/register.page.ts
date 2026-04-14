import { Component } from '@angular/core';
import { Api } from '../services/api';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';

@Component({
  standalone: false,
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
})
export class RegisterPage {

  pageTitle = "Register";
  name = '';
  email = '';
  password = '';
  role = '';

  constructor(private api: Api, private router: Router, private toastController: ToastController) { }

  async showToast(message: string, color: string = 'success') {
    const toast = await this.toastController.create({
      message: message,
      duration: 2000,
      color: color,
      position: 'top'
    });
    toast.present();
  }

  register() {
    if (!this.name || !this.email || !this.password || !this.role) {
      this.showToast('Please fill all fields', 'danger');
      return;
    }


    this.api.post('/register/', { name: this.name, email: this.email, password: this.password, role: this.role })
      .subscribe((res: any) => {
        if (res.success) {
          sessionStorage.setItem("user", JSON.stringify({ name: this.name, email: this.email, password: this.password, role: this.role }));
          this.showToast('Registration Successful', 'success');

        } else {
          this.showToast(res.message, 'danger');
        }
      });
  }


}