import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Artist } from '../models/artist';

@Injectable({
  providedIn: 'root'
})
export class ArtistService {
  private apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) { }

  getActiveArtists(): Observable<Artist[]> {
    return this.http.get<Artist[]>(`${this.apiUrl}/public/artists`);
  }

  getArtist(id: number): Observable<Artist> {
    return this.http.get<Artist>(`${this.apiUrl}/public/artists/${id}`);
  }

  getAllArtists(): Observable<Artist[]> {
    return this.http.get<Artist[]>(`${this.apiUrl}/admin/artists`);
  }

  createArtist(artist: Artist): Observable<Artist> {
    return this.http.post<Artist>(`${this.apiUrl}/admin/artists`, artist);
  }

  updateArtist(id: number, artist: Artist): Observable<Artist> {
    return this.http.put<Artist>(`${this.apiUrl}/admin/artists/${id}`, artist);
  }

  deleteArtist(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/admin/artists/${id}`);
  }
}
