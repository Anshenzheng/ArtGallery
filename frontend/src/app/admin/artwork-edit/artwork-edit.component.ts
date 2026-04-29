import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ArtworkService } from '../../services/artwork.service';
import { ArtistService } from '../../services/artist.service';
import { Artwork } from '../../models/artwork';
import { ArtworkSeries } from '../../models/artwork-series';
import { Artist } from '../../models/artist';

@Component({
  selector: 'app-admin-artwork-edit',
  templateUrl: './artwork-edit.component.html',
  styleUrls: ['./artwork-edit.component.scss']
})
export class AdminArtworkEditComponent implements OnInit {
  artworkForm: FormGroup;
  isEdit = false;
  artworkId: number | null = null;
  seriesList: ArtworkSeries[] = [];
  artists: Artist[] = [];
  isLoading = true;
  isSubmitting = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private artworkService: ArtworkService,
    private artistService: ArtistService
  ) {
    this.artworkForm = this.fb.group({
      title: ['', Validators.required],
      imageUrl: ['', Validators.required],
      description: [''],
      year: [''],
      medium: [''],
      size: [''],
      seriesId: [null],
      artistId: [null],
      sortOrder: [0],
      active: [true],
      featured: [false]
    });
  }

  ngOnInit(): void {
    this.loadSeries();
    this.loadArtists();

    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEdit = true;
        this.artworkId = +params['id'];
        this.loadArtwork(this.artworkId);
      } else {
        this.isLoading = false;
      }
    });
  }

  loadSeries(): void {
    this.artworkService.getAllSeries().subscribe({
      next: (data) => {
        this.seriesList = data;
      },
      error: (err) => {
        console.error('Failed to load series', err);
      }
    });
  }

  loadArtists(): void {
    this.artistService.getAllArtists().subscribe({
      next: (data) => {
        this.artists = data;
      },
      error: (err) => {
        console.error('Failed to load artists', err);
      }
    });
  }

  loadArtwork(id: number): void {
    this.artworkService.getArtwork(id).subscribe({
      next: (data) => {
        this.artworkForm.patchValue({
          title: data.title,
          imageUrl: data.imageUrl,
          description: data.description || '',
          year: data.year || '',
          medium: data.medium || '',
          size: data.size || '',
          seriesId: data.series?.id || null,
          artistId: data.artist?.id || null,
          sortOrder: data.sortOrder || 0,
          active: data.active,
          featured: data.featured
        });
      },
      error: (err) => {
        console.error('Failed to load artwork', err);
        this.router.navigate(['/admin/artworks']);
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.artworkForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    this.error = '';

    const formValue = this.artworkForm.value;
    const artwork: any = {
      title: formValue.title,
      imageUrl: formValue.imageUrl,
      description: formValue.description,
      year: formValue.year,
      medium: formValue.medium,
      size: formValue.size,
      sortOrder: formValue.sortOrder,
      active: formValue.active,
      featured: formValue.featured
    };

    if (formValue.seriesId) {
      artwork.series = { id: formValue.seriesId } as ArtworkSeries;
    }

    if (formValue.artistId) {
      artwork.artist = { id: formValue.artistId } as Artist;
    }

    if (this.isEdit && this.artworkId) {
      this.artworkService.updateArtwork(this.artworkId, artwork).subscribe({
        next: () => {
          this.router.navigate(['/admin/artworks']);
        },
        error: (err) => {
          this.error = '保存失败，请重试';
          this.isSubmitting = false;
        }
      });
    } else {
      this.artworkService.createArtwork(artwork).subscribe({
        next: () => {
          this.router.navigate(['/admin/artworks']);
        },
        error: (err) => {
          this.error = '创建失败，请重试';
          this.isSubmitting = false;
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/admin/artworks']);
  }
}
