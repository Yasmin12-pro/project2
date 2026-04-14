import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Api {

  baseUrl = 'http://127.0.0.1:8000';

  constructor(private http: HttpClient) { }

  login(data: any) {
    return this.http.post(this.baseUrl + '/login/', data);
  }

  post(endpoint: string, data: any): Observable<any> {
    return this.http.post(this.baseUrl + endpoint, data);
  }

  postKnowledge(data: any): Observable<any> {
    return this.http.post(this.baseUrl + '/post-knowledge/', data);
  }

  getFeed(): Observable<any> {
    return this.http.get(this.baseUrl + '/feed-knowledge/');
  }

  getKnowledgeDetails(id: any): Observable<any> {
    return this.http.get(this.baseUrl + '/knowledge-detail/' + id + '/');
  }

  deleteKnowledge(id: any): Observable<any> {
    return this.http.delete(this.baseUrl + '/delete-knowledge/' + id + '/');
  }

  searchknowledge(search: any): Observable<any> {
    return this.http.get(this.baseUrl + '/search-knowledge/?search=' + search);
  }
  get(url: any) {
    return this.http.get(this.baseUrl + url);
  }

}