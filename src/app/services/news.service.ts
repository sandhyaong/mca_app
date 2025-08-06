import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.prod';

interface Article {
  id: number;
  title: string;
  date: string;
  content: string;
  summary: string;
  image_url: string;
  category: string;
  source: string;
  article_url: string;
}

interface Articleimmi {
  title: string;
  date: string;
  content: string;
  summary: string;
  image: string;
  link: string;
}

@Injectable({
  providedIn: 'root'
})
export class NewsService {
  private apiUrl = environment.newsApiUrl; // Adjust as needed
  private apiUrlimmi = environment.apiUrlimmi;

  constructor(private http: HttpClient) { }

  getArticles(year: number): Observable<{ articles: Article[] }> {
    return this.http.get<{ articles: Article[] }>(`${this.apiUrl}?year=${year}`);
  }

  getImmigrationArticles(page: number = 1): Observable<Articleimmi[]> {
    return this.http.get<Articleimmi[]>(this.apiUrlimmi, { params: { page: page.toString() } }).pipe(
    );
  }


}
