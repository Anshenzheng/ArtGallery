import { Component, OnInit } from '@angular/core';
import { ArtworkService } from '../../services/artwork.service';
import { Artwork } from '../../models/artwork';
import { ArtworkSeries } from '../../models/artwork-series';

@Component({
  selector: 'app-artworks',
  templateUrl: './artworks.component.html',
  styleUrls: ['./artworks.component.scss']
})
export class ArtworksComponent implements OnInit {
  seriesList: ArtworkSeries[] = [];
  artworks: Artwork[] = [];
  filteredArtworks: Artwork[] = [];
  selectedSeries: ArtworkSeries | null = null;
  isLoading = true;

  constructor(private artworkService: ArtworkService) { }

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.artworkService.getActiveSeries().subscribe({
      next: (series) => {
        this.seriesList = series;
      },
      error: (err) => {
        console.error('Failed to load series', err);
      }
    });

    this.artworkService.getActiveArtworks().subscribe({
      next: (data) => {
        this.artworks = data;
        this.filteredArtworks = data;
      },
      error: (err) => {
        console.error('Failed to load artworks', err);
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  selectSeries(series: ArtworkSeries | null): void {
    this.selectedSeries = series;
    
    if (!series) {
      this.filteredArtworks = this.artworks;
    } else {
      this.filteredArtworks = this.artworks.filter(
        artwork => artwork.series?.id === series.id
      );
    }
  }

  isSelected(series: ArtworkSeries | null): boolean {
    if (!series) {
      return !this.selectedSeries;
    }
    return this.selectedSeries?.id === series.id;
  }
}
