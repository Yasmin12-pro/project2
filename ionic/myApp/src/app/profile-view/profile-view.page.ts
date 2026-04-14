import { Component, OnInit } from '@angular/core';
import { Api } from '../services/api';

@Component({
  standalone: false,
  selector: 'app-profile-view',
  templateUrl: './profile-view.page.html',
  styleUrls: ['./profile-view.page.scss'],
})
export class ProfileViewPage implements OnInit {

  name: any;
  email: any;
  password: any;
  role: any;

  posts: any[] = [];

  constructor(private api: Api) { }

  ngOnInit() {

    const user = JSON.parse(sessionStorage.getItem("user") || '{}');

    this.name = user.name;
    this.email = user.email;
    this.password = user.password;
    this.role = user.role;




    this.api.get('/user-posts/' + this.email).subscribe((res: any) => {

      this.posts = res;

    });

  }
  pageTitle = "Profile View";
}