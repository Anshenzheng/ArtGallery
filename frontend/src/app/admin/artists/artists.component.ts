import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { ArtistService } from '../../services/artist.service';
import { Artist } from '../../models/artist';

@Component({
  selector: 'app-admin-artists',
  templateUrl: './artists.component.html',
  styleUrls: ['./artists.component.scss']
})
export class AdminArtistsComponent implements OnInit {
  artists: Artist[] = [];
  artistForm: FormGroup;
  isEdit = false;
  editId: number | null = null;
  isLoading = true;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private artistService: ArtistService
  ) {
    this.artistForm = this.fb.group({
      name: ['', Validators.required],
      bio: [''],
      experience: [''],
      education: [''],
      awards: [''],
      sortOrder: [0],
      active: [true]
    });
  }

  ngOnInit(): void {
    this.loadArtists();
  }

  loadArtists(): void {
    this.artistService.getAllArtists().subscribe({
      next: (data: Artist[]) => {
        this.artists = data;
      },
      error: (err: HttpErrorResponse) => {
        console.error('Failed to load artists', err);
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.artistForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    const artist: Artist = this.artistForm.value as Artist;

    if (this.isEdit && this.editId !== null) {
      this.artistService.updateArtist(this.editId, artist).subscribe({
        next: () => {
          this.resetForm();
          this.loadArtists();
        },
        error: (err: HttpErrorResponse) => {
          console.error('Failed to update artist', err);
          this.isSubmitting = false;
        }
      });
    } else {
      this.artistService.createArtist(artist).subscribe({
        next: () => {
          this.resetForm();
          this.loadArtists();
        },
        error: (err: HttpErrorResponse) => {
          console.error('Failed to create artist', err);
          this.isSubmitting = false;
        }
      });
    }
  }

  editArtist(artist: Artist): void {
    this.isEdit = true;
    this.editId = artist.id;
    this.artistForm.patchValue({
      name: artist.name,
      bio: artist.bio || '',
      experience: artist.experience || '',
      education: artist.education || '',
      awards: artist.awards || '',
      sortOrder: artist.sortOrder || 0,
      active: artist.active
    });
  }

  deleteArtist(id: number): void {
    if (confirm('确定要删除这个艺术家吗？')) {
      this.artistService.deleteArtist(id).subscribe({
        next: () => {
          this.loadArtists();
        },
        error: (err: HttpErrorResponse) => {
          console.error('Failed to delete artist', err);
        }
      });
    }
  }

  resetForm(): void {
    this.isEdit = false;
    this.editId = null;
    this.isSubmitting = false;
    this.artistForm.reset({
      name: '',
      bio: '',
      experience: '',
      education: '',
      awards: '',
      sortOrder: 0,
      active: true
    });
  }
}
