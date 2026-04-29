import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ArtworkService } from '../../services/artwork.service';
import { ArtworkSeries } from '../../models/artwork-series';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-admin-series',
  templateUrl: './series.component.html',
  styleUrls: ['./series.component.scss']
})
export class AdminSeriesComponent implements OnInit {
  seriesList: ArtworkSeries[] = [];
  seriesForm: FormGroup;
  isEdit = false;
  editId: number | null = null;
  isLoading = true;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private artworkService: ArtworkService
  ) {
    this.seriesForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      sortOrder: [0],
      active: [true]
    });
  }

  ngOnInit(): void {
    this.loadSeries();
  }

  loadSeries(): void {
    this.artworkService.getAllSeries().subscribe({
      next: (data: ArtworkSeries[]) => {
        this.seriesList = data;
      },
      error: (err: HttpErrorResponse) => {
        console.error('Failed to load series', err);
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.seriesForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    const series: ArtworkSeries = this.seriesForm.value as ArtworkSeries;

    if (this.isEdit && this.editId !== null) {
      this.artworkService.updateSeries(this.editId, series).subscribe({
        next: () => {
          this.resetForm();
          this.loadSeries();
        },
        error: (err: HttpErrorResponse) => {
          console.error('Failed to update series', err);
          this.isSubmitting = false;
        }
      });
    } else {
      this.artworkService.createSeries(series).subscribe({
        next: () => {
          this.resetForm();
          this.loadSeries();
        },
        error: (err: HttpErrorResponse) => {
          console.error('Failed to create series', err);
          this.isSubmitting = false;
        }
      });
    }
  }

  editSeries(series: ArtworkSeries): void {
    this.isEdit = true;
    this.editId = series.id;
    this.seriesForm.patchValue({
      name: series.name,
      description: series.description || '',
      sortOrder: series.sortOrder || 0,
      active: series.active
    });
  }

  deleteSeries(id: number): void {
    if (confirm('确定要删除这个系列吗？')) {
      this.artworkService.deleteSeries(id).subscribe({
        next: () => {
          this.loadSeries();
        },
        error: (err: HttpErrorResponse) => {
          console.error('Failed to delete series', err);
        }
      });
    }
  }

  resetForm(): void {
    this.isEdit = false;
    this.editId = null;
    this.isSubmitting = false;
    this.seriesForm.reset({
      name: '',
      description: '',
      sortOrder: 0,
      active: true
    });
  }
}
