import { Component, OnInit } from '@angular/core';
import { CarouselService } from '../../services/carousel.service';
import { ArtworkService } from '../../services/artwork.service';
import { NewsService } from '../../services/news.service';
import { Carousel } from '../../models/carousel';
import { Artwork } from '../../models/artwork';
import { News } from '../../models/news';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  carousels: Carousel[] = [];
  featuredArtworks: Artwork[] = [];
  recentNews: News[] = [];
  isLoading = true;

  constructor(
    private carouselService: CarouselService,
    private artworkService: ArtworkService,
    private newsService: NewsService
  ) { }

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.carouselService.getActiveCarousels().subscribe({
      next: (data) => {
        this.carousels = data;
      },
      error: (err) => {
        console.error('Failed to load carousels', err);
      }
    });

    this.artworkService.getFeaturedArtworks().subscribe({
      next: (data) => {
        this.featuredArtworks = data.slice(0, 6);
      },
      error: (err) => {
        console.error('Failed to load featured artworks', err);
      }
    });

    this.newsService.getActiveNews().subscribe({
      next: (data) => {
        this.recentNews = data.slice(0, 4);
      },
      error: (err) => {
        console.error('Failed to load news', err);
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }
}
