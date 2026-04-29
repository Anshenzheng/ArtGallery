import { Component, OnInit } from '@angular/core';
import { ArtworkService } from '../../services/artwork.service';
import { NewsService } from '../../services/news.service';
import { ArtistService } from '../../services/artist.service';
import { Artwork } from '../../models/artwork';
import { News } from '../../models/news';
import { Artist } from '../../models/artist';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class AdminDashboardComponent implements OnInit {
  artworksCount = 0;
  newsCount = 0;
  artistsCount = 0;
  recentArtworks: Artwork[] = [];
  recentNews: News[] = [];
  isLoading = true;

  constructor(
    private artworkService: ArtworkService,
    private newsService: NewsService,
    private artistService: ArtistService
  ) { }

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.artworkService.getAllArtworks().subscribe({
      next: (data) => {
        this.artworksCount = data.length;
        this.recentArtworks = data.slice(0, 5);
      },
      error: (err) => {
        console.error('Failed to load artworks', err);
      }
    });

    this.newsService.getAllNews().subscribe({
      next: (data) => {
        this.newsCount = data.length;
        this.recentNews = data.slice(0, 5);
      },
      error: (err) => {
        console.error('Failed to load news', err);
      }
    });

    this.artistService.getAllArtists().subscribe({
      next: (data) => {
        this.artistsCount = data.length;
      },
      error: (err) => {
        console.error('Failed to load artists', err);
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }
}
