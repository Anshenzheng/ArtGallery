import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Carousel } from '../models/carousel';

@Injectable({
  providedIn: 'root'
})
export class CarouselService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) { }

  getActiveCarousels(): Observable<Carousel[]> {
    return this.http.get<Carousel[]>(`${this.apiUrl}/public/carousels`);
  }

  getAllCarousels(): Observable<Carousel[]> {
    return this.http.get<Carousel[]>(`${this.apiUrl}/admin/carousels`);
  }

  createCarousel(carousel: Carousel): Observable<Carousel> {
    return this.http.post<Carousel>(`${this.apiUrl}/admin/carousels`, carousel);
  }

  updateCarousel(id: number, carousel: Carousel): Observable<Carousel> {
    return this.http.put<Carousel>(`${this.apiUrl}/admin/carousels/${id}`, carousel);
  }

  deleteCarousel(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/admin/carousels/${id}`);
  }
}
