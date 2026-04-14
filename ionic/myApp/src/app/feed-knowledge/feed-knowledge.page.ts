import { Component, OnInit } from '@angular/core';
import { Api } from '../services/api';
import { Router } from '@angular/router';

@Component({
  standalone: false,
  selector: 'app-feed-knowledge',
  templateUrl: './feed-knowledge.page.html',
  styleUrls: ['./feed-knowledge.page.scss'],
})
export class FeedKnowledgePage implements OnInit {

  feedList: any[] = [];
  selectedId: any;

  constructor(
    private api: Api,
    private router: Router
  ) { }

  ngOnInit() {
    this.loadFeed();
  }

  loadFeed() {
    this.api.getFeed().subscribe((data: any) => {
      console.log(data, "data");


      this.feedList = data.map((item: any) => {
        item.showDetails = false;
        return item;
      });

      console.log(this.feedList);
    });
  }


  toggleDetails(item: any) {
    item.showDetails = !item.showDetails;
    this.selectedId = item.id;
  }

  openDetails(id: number) {
    this.router.navigate(['/knowledge-details', id]);
  }

  deleteItem(id: number) {
    this.api.deleteKnowledge(id).subscribe(() => {
      this.loadFeed();
    });
  }
  pageTitle = "Feed Knowledge";
}