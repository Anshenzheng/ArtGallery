import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Artwork } from '../models/artwork';
import { ArtworkSeries } from '../models/artwork-series';

@Injectable({
  providedIn: 'root'
})
export class ArtworkService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) { }

  getActiveArtworks(): Observable<Artwork[]> {
    return this.http.get<Artwork[]>(`${this.apiUrl}/public/artworks`);
  }

  getArtwork(id: number): Observable<Artwork> {
    return this.http.get<Artwork>(`${this.apiUrl}/public/artworks/${id}`);
  }

  getFeaturedArtworks(): Observable<Artwork[]> {
    return this.http.get<Artwork[]>(`${this.apiUrl}/public/featured`);
  }

  getActiveSeries(): Observable<ArtworkSeries[]> {
    return this.http.get<ArtworkSeries[]>(`${this.apiUrl}/public/series`);
  }

  getSeries(id: number): Observable<ArtworkSeries> {
    return this.http.get<ArtworkSeries>(`${this.apiUrl}/public/series/${id}`);
  }

  getArtworksBySeries(seriesId: number): Observable<Artwork[]> {
    return this.http.get<Artwork[]>(`${this.apiUrl}/public/series/${seriesId}/artworks`);
  }

  getAllArtworks(): Observable<Artwork[]> {
    return this.http.get<Artwork[]>(`${this.apiUrl}/admin/artworks`);
  }

  createArtwork(artwork: Artwork): Observable<Artwork> {
    return this.http.post<Artwork>(`${this.apiUrl}/admin/artworks`, artwork);
  }

  updateArtwork(id: number, artwork: Artwork): Observable<Artwork> {
    return this.http.put<Artwork>(`${this.apiUrl}/admin/artworks/${id}`, artwork);
  }

  deleteArtwork(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/admin/artworks/${id}`);
  }

  getAllSeries(): Observable<ArtworkSeries[]> {
    return this.http.get<ArtworkSeries[]>(`${this.apiUrl}/admin/series`);
  }

  createSeries(series: ArtworkSeries): Observable<ArtworkSeries> {
    return this.http.post<ArtworkSeries>(`${this.apiUrl}/admin/series`, series);
  }

  updateSeries(id: number, series: ArtworkSeries): Observable<ArtworkSeries> {
    return this.http.put<ArtworkSeries>(`${this.apiUrl}/admin/series/${id}`, series);
  }

  deleteSeries(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/admin/series/${id}`);
  }
}
