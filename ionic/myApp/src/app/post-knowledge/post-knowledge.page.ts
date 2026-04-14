import { Component } from '@angular/core';
import { Api } from '../services/api';
import { NavController, ToastController } from '@ionic/angular';

@Component({
  standalone: false,
  selector: 'app-post-knowledge',
  templateUrl: './post-knowledge.page.html',
  styleUrls: ['./post-knowledge.page.scss'],
})
export class PostKnowledgePage {

  pageTitle = "Post Knowledge";

  formData = {
    title: '',
    description: '',
    category: '',
    amount_type: '',
    amount: ''
  };

  constructor(
    private api: Api,
    private navCtrl: NavController,
    private toastCtrl: ToastController
  ) { }


  async showToast(message: string, color: string = 'success') {
    const toast = await this.toastCtrl.create({
      message: message,
      duration: 2000,
      position: 'top',
      color: color
    });
    await toast.present();
  }


  submit() {

    console.log("Submit clicked");


    if (!this.formData.title || !this.formData.description || !this.formData.category) {
      this.showToast('Please fill all required fields ❗', 'warning');
      return;
    }


    this.api.postKnowledge(this.formData).subscribe(
      (res: any) => {

        console.log(res);


        if (res.status === 'success' || res.success) {

          this.showToast('Posted Successfully ✅', 'success');


          this.formData = {
            title: '',
            description: '',
            category: '',
            amount_type: '',
            amount: ''
          };


          setTimeout(() => {
            this.navCtrl.navigateForward('/feed-knowledge');
          }, 1500);

        } else {
          this.showToast('Something went wrong ❌', 'danger');
        }

      },
      (error) => {
        console.error(error);
        this.showToast('Server error ⚠️', 'warning');
      }
    );
  }

}