import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ArtworkService } from '../../services/artwork.service';
import { Artwork } from '../../models/artwork';

@Component({
  selector: 'app-artwork-detail',
  templateUrl: './artwork-detail.component.html',
  styleUrls: ['./artwork-detail.component.scss']
})
export class ArtworkDetailComponent implements OnInit {
  artwork: Artwork | null = null;
  relatedArtworks: Artwork[] = [];
  isLoading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private artworkService: ArtworkService
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      this.loadArtwork(id);
    });
  }

  loadArtwork(id: number): void {
    this.isLoading = true;
    
    this.artworkService.getArtwork(id).subscribe({
      next: (data) => {
        this.artwork = data;
        if (data.series) {
          this.loadRelatedArtworks(data);
        }
      },
      error: (err) => {
        console.error('Failed to load artwork', err);
        this.router.navigate(['/artworks']);
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  loadRelatedArtworks(currentArtwork: Artwork): void {
    if (!currentArtwork.series) return;
    
    this.artworkService.getArtworksBySeries(currentArtwork.series.id).subscribe({
      next: (data) => {
        this.relatedArtworks = data.filter(a => a.id !== currentArtwork.id).slice(0, 4);
      },
      error: (err) => {
        console.error('Failed to load related artworks', err);
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/artworks']);
  }
}
