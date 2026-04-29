import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { CarouselService } from '../../services/carousel.service';
import { Carousel } from '../../models/carousel';

@Component({
  selector: 'app-admin-carousels',
  templateUrl: './carousels.component.html',
  styleUrls: ['./carousels.component.scss']
})
export class AdminCarouselsComponent implements OnInit {
  carousels: Carousel[] = [];
  carouselForm: FormGroup;
  isEdit = false;
  editId: number | null = null;
  isLoading = true;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private carouselService: CarouselService
  ) {
    this.carouselForm = this.fb.group({
      title: ['', Validators.required],
      subtitle: [''],
      imageUrl: ['', Validators.required],
      link: [''],
      sortOrder: [0],
      active: [true]
    });
  }

  ngOnInit(): void {
    this.loadCarousels();
  }

  loadCarousels(): void {
    this.carouselService.getAllCarousels().subscribe({
      next: (data: Carousel[]) => {
        this.carousels = data;
      },
      error: (err: HttpErrorResponse) => {
        console.error('Failed to load carousels', err);
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.carouselForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    const carousel: Carousel = this.carouselForm.value as Carousel;

    if (this.isEdit && this.editId !== null) {
      this.carouselService.updateCarousel(this.editId, carousel).subscribe({
        next: () => {
          this.resetForm();
          this.loadCarousels();
        },
        error: (err: HttpErrorResponse) => {
          console.error('Failed to update carousel', err);
          this.isSubmitting = false;
        }
      });
    } else {
      this.carouselService.createCarousel(carousel).subscribe({
        next: () => {
          this.resetForm();
          this.loadCarousels();
        },
        error: (err: HttpErrorResponse) => {
          console.error('Failed to create carousel', err);
          this.isSubmitting = false;
        }
      });
    }
  }

  editCarousel(carousel: Carousel): void {
    this.isEdit = true;
    this.editId = carousel.id;
    this.carouselForm.patchValue({
      title: carousel.title,
      subtitle: carousel.subtitle || '',
      imageUrl: carousel.imageUrl,
      link: carousel.link || '',
      sortOrder: carousel.sortOrder || 0,
      active: carousel.active
    });
  }

  deleteCarousel(id: number): void {
    if (confirm('确定要删除这个轮播图吗？')) {
      this.carouselService.deleteCarousel(id).subscribe({
        next: () => {
          this.loadCarousels();
        },
        error: (err: HttpErrorResponse) => {
          console.error('Failed to delete carousel', err);
        }
      });
    }
  }

  resetForm(): void {
    this.isEdit = false;
    this.editId = null;
    this.isSubmitting = false;
    this.carouselForm.reset({
      title: '',
      subtitle: '',
      imageUrl: '',
      link: '',
      sortOrder: 0,
      active: true
    });
  }
}
