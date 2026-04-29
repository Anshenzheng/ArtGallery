import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { News, NewsCategory } from '../models/news';

@Injectable({
  providedIn: 'root'
})
export class NewsService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) { }

  getActiveNews(): Observable<News[]> {
    return this.http.get<News[]>(`${this.apiUrl}/public/news`);
  }

  getNews(id: number): Observable<News> {
    return this.http.get<News>(`${this.apiUrl}/public/news/${id}`);
  }

  getNewsByCategory(category: NewsCategory): Observable<News[]> {
    return this.http.get<News[]>(`${this.apiUrl}/public/news/category/${category}`);
  }

  getAllNews(): Observable<News[]> {
    return this.http.get<News[]>(`${this.apiUrl}/admin/news`);
  }

  createNews(news: News): Observable<News> {
    return this.http.post<News>(`${this.apiUrl}/admin/news`, news);
  }

  updateNews(id: number, news: News): Observable<News> {
    return this.http.put<News>(`${this.apiUrl}/admin/news/${id}`, news);
  }

  deleteNews(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/admin/news/${id}`);
  }
}
