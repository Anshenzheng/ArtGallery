import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CarouselService } from '../../services/carousel.service';
import { Carousel } from '../../models/carousel';

@Component({
  selector: 'app-admin-carousels',
  template: `
    <div class="admin-carousels">
      <div class="page-header">
        <h1 class="page-title">轮播图管理</h1>
      </div>

      <div class="admin-card" *ngIf="!isLoading">
        <form [formGroup]="carouselForm" (ngSubmit)="onSubmit()" class="add-form">
          <h3 class="form-title">{{ isEdit ? '编辑轮播图' : '添加轮播图' }}</h3>
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label">标题 *</label>
              <input type="text" formControlName="title" class="form-input" placeholder="请输入标题">
            </div>
            <div class="form-group">
              <label class="form-label">副标题</label>
              <input type="text" formControlName="subtitle" class="form-input" placeholder="请输入副标题">
            </div>
            <div class="form-group">
              <label class="form-label">图片URL *</label>
              <input type="text" formControlName="imageUrl" class="form-input" placeholder="请输入图片URL">
            </div>
            <div class="form-group">
              <label class="form-label">跳转链接</label>
              <input type="text" formControlName="link" class="form-input" placeholder="请输入跳转链接（如 /artworks）">
            </div>
            <div class="form-group">
              <label class="form-label">排序</label>
              <input type="number" formControlName="sortOrder" class="form-input">
            </div>
            <div class="form-group checkbox-group">
              <label class="checkbox-label">
                <input type="checkbox" formControlName="active">
                <span>启用</span>
              </label>
            </div>
          </div>
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" (click)="resetForm()">重置</button>
            <button type="submit" class="btn btn-primary" [disabled]="isSubmitting">
              <span *ngIf="!isSubmitting">{{ isEdit ? '保存' : '创建' }}</span>
              <span *ngIf="isSubmitting">保存中...</span>
            </button>
          </div>
        </form>

        <div class="carousel-list" *ngIf="carousels.length > 0">
          <h3 class="list-title">已有轮播图</h3>
          <table class="admin-table">
            <thead>
              <tr>
                <th>预览</th>
                <th>标题</th>
                <th>排序</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let carousel of carousels">
                <td>
                  <div class="thumbnail" *ngIf="carousel.imageUrl">
                    <img [src]="carousel.imageUrl" [alt]="carousel.title">
                  </div>
                  <span *ngIf="!carousel.imageUrl">-</span>
                </td>
                <td>{{ carousel.title }}</td>
                <td>{{ carousel.sortOrder }}</td>
                <td>
                  <span class="badge" [class.active]="carousel.active">
                    {{ carousel.active ? '启用' : '禁用' }}
                  </span>
                </td>
                <td>
                  <div class="action-buttons">
                    <button class="action-btn edit" (click)="editCarousel(carousel)">编辑</button>
                    <button class="action-btn delete" (click)="deleteCarousel(carousel.id)">删除</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="empty-state" *ngIf="carousels.length === 0">
          <p>暂无轮播图</p>
        </div>
      </div>

      <div class="loading" *ngIf="isLoading">加载中...</div>
    </div>
  `,
  styles: [`
    .admin-carousels { max-width: 900px; }
    .page-header { margin-bottom: 24px; }
    .page-title { font-family: 'Noto Serif SC', serif; font-size: 1.5rem; }
    .add-form { margin-bottom: 40px; padding-bottom: 40px; border-bottom: 1px solid var(--border-color); }
    .form-title { font-size: 1.1rem; margin-bottom: 20px; }
    .form-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
    .form-group.checkbox-group { display: flex; gap: 32px; align-items: center; }
    .checkbox-label { display: flex; align-items: center; gap: 8px; cursor: pointer; }
    .form-actions { display: flex; gap: 12px; justify-content: flex-end; margin-top: 20px; }
    .list-title { font-size: 1.1rem; margin-bottom: 16px; }
    .thumbnail { width: 80px; height: 45px; overflow: hidden; border-radius: 2px; }
    .thumbnail img { width: 100%; height: 100%; object-fit: cover; }
    .badge { display: inline-block; padding: 4px 12px; font-size: 0.75rem; border-radius: 2px; background-color: var(--light-gray); color: var(--secondary-color); }
    .badge.active { background-color: #dcfce7; color: #166534; }
    .empty-state { text-align: center; padding: 40px 0; color: var(--secondary-color); }
    .loading { text-align: center; padding: 60px 0; color: var(--secondary-color); }
    @media (max-width: 768px) { .form-grid { grid-template-columns: 1fr; } }
  `]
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
      next: (data) => {
        this.carousels = data;
      },
      error: (err) => {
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
    const carousel = this.carouselForm.value;

    if (this.isEdit && this.editId) {
      this.carouselService.updateCarousel(this.editId, carousel).subscribe({
        next: () => {
          this.resetForm();
          this.loadCarousels();
        },
        error: (err) => {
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
        error: (err) => {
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
        error: (err) => {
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
