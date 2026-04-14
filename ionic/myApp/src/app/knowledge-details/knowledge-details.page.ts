import { Component, OnInit } from '@angular/core';
import { Api } from '../services/api';

@Component({
  standalone: false,
  selector: 'app-knowledge-details',
  templateUrl: './knowledge-details.page.html',
})
export class KnowledgeDetailsPage implements OnInit {

  details: any;
  search: any;
  searchResult: any[] = [];

  constructor(private api: Api) { }

  ngOnInit() { }

  searchKnowledge() {

    this.api.searchknowledge(this.search).subscribe((data: any) => {

      console.log(data);

      this.searchResult = data.data;

    })

  }
  pageTitle = "Knowledge Details";
}