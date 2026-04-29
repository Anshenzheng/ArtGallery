import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ArtworkService } from '../../services/artwork.service';
import { Artwork } from '../../models/artwork';

@Component({
  selector: 'app-admin-artworks',
  templateUrl: './artworks.component.html',
  styleUrls: ['./artworks.component.scss']
})
export class AdminArtworksComponent implements OnInit {
  artworks: Artwork[] = [];
  isLoading = true;

  constructor(
    private router: Router,
    private artworkService: ArtworkService
  ) { }

  ngOnInit(): void {
    this.loadArtworks();
  }

  loadArtworks(): void {
    this.artworkService.getAllArtworks().subscribe({
      next: (data) => {
        this.artworks = data;
      },
      error: (err) => {
        console.error('Failed to load artworks', err);
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  editArtwork(id: number): void {
    this.router.navigate(['/admin/artworks/edit', id]);
  }

  deleteArtwork(id: number): void {
    if (confirm('确定要删除这个作品吗？')) {
      this.artworkService.deleteArtwork(id).subscribe({
        next: () => {
          this.loadArtworks();
        },
        error: (err) => {
          console.error('Failed to delete artwork', err);
        }
      });
    }
  }
}
