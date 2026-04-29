import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NewsService } from '../../services/news.service';
import { News, NewsCategory, NewsCategoryLabel } from '../../models/news';

@Component({
  selector: 'app-admin-news-edit',
  template: `
    <div class="admin-news-edit">
      <div class="page-header">
        <button class="back-btn" (click)="goBack()">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M15 18l-6-6 6-6"/>
          </svg>
          返回
        </button>
        <h1 class="page-title">{{ isEdit ? '编辑新闻' : '发布新闻' }}</h1>
      </div>

      <div class="admin-card" *ngIf="!isLoading">
        <form [formGroup]="newsForm" (ngSubmit)="onSubmit()">
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label">标题 *</label>
              <input type="text" formControlName="title" class="form-input" placeholder="请输入新闻标题">
            </div>
            <div class="form-group">
              <label class="form-label">分类 *</label>
              <select formControlName="category" class="form-input">
                <option [ngValue]="NewsCategory.EXHIBITION">{{ NewsCategoryLabel.EXHIBITION }}</option>
                <option [ngValue]="NewsCategory.MEDIA">{{ NewsCategoryLabel.MEDIA }}</option>
                <option [ngValue]="NewsCategory.EVENT">{{ NewsCategoryLabel.EVENT }}</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">副标题</label>
              <input type="text" formControlName="subtitle" class="form-input" placeholder="请输入副标题">
            </div>
            <div class="form-group">
              <label class="form-label">封面图片URL</label>
              <input type="text" formControlName="coverImage" class="form-input" placeholder="请输入图片URL">
            </div>
            <div class="form-group">
              <label class="form-label">日期</label>
              <input type="date" formControlName="date" class="form-input">
            </div>
            <div class="form-group">
              <label class="form-label">地点</label>
              <input type="text" formControlName="location" class="form-input" placeholder="请输入地点">
            </div>
            <div class="form-group full-width">
              <label class="form-label">摘要</label>
              <textarea formControlName="summary" class="form-input form-textarea" placeholder="请输入新闻摘要"></textarea>
            </div>
            <div class="form-group full-width">
              <label class="form-label">内容</label>
              <textarea formControlName="content" class="form-input form-textarea" style="min-height: 200px;" placeholder="请输入新闻内容"></textarea>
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
            <button type="button" class="btn btn-secondary" (click)="goBack()">取消</button>
            <button type="submit" class="btn btn-primary" [disabled]="isSubmitting">
              <span *ngIf="!isSubmitting">{{ isEdit ? '保存' : '发布' }}</span>
              <span *ngIf="isSubmitting">保存中...</span>
            </button>
          </div>
        </form>
      </div>

      <div class="loading" *ngIf="isLoading">加载中...</div>
    </div>
  `,
  styles: [`
    .admin-news-edit { max-width: 900px; }
    .page-header { display: flex; align-items: center; gap: 16px; margin-bottom: 24px; }
    .back-btn { display: inline-flex; align-items: center; gap: 8px; padding: 10px 16px; background: none; border: 1px solid var(--border-color); color: var(--secondary-color); font-size: 0.85rem; cursor: pointer; transition: var(--transition); }
    .back-btn svg { width: 16px; height: 16px; }
    .back-btn:hover { background-color: var(--primary-color); border-color: var(--primary-color); color: var(--white); }
    .page-title { font-family: 'Noto Serif SC', serif; font-size: 1.5rem; }
    .form-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
    .form-group.full-width { grid-column: span 2; }
    .form-group.checkbox-group { display: flex; gap: 32px; align-items: center; }
    .checkbox-label { display: flex; align-items: center; gap: 8px; cursor: pointer; }
    .form-actions { display: flex; gap: 12px; justify-content: flex-end; margin-top: 24px; padding-top: 24px; border-top: 1px solid var(--border-color); }
    .loading { text-align: center; padding: 60px 0; color: var(--secondary-color); }
    @media (max-width: 768px) { .form-grid { grid-template-columns: 1fr; } .form-group.full-width { grid-column: span 1; } .form-actions { flex-direction: column; } }
  `]
})
export class AdminNewsEditComponent implements OnInit {
  NewsCategory = NewsCategory;
  NewsCategoryLabel = NewsCategoryLabel;

  newsForm: FormGroup;
  isEdit = false;
  newsId: number | null = null;
  isLoading = true;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private newsService: NewsService
  ) {
    this.newsForm = this.fb.group({
      title: ['', Validators.required],
      category: [NewsCategory.EXHIBITION, Validators.required],
      subtitle: [''],
      coverImage: [''],
      summary: [''],
      content: [''],
      date: [''],
      location: [''],
      sortOrder: [0],
      active: [true]
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEdit = true;
        this.newsId = +params['id'];
        this.loadNews(this.newsId);
      } else {
        this.isLoading = false;
      }
    });
  }

  loadNews(id: number): void {
    this.newsService.getNews(id).subscribe({
      next: (data) => {
        this.newsForm.patchValue({
          title: data.title,
          category: data.category,
          subtitle: data.subtitle || '',
          coverImage: data.coverImage || '',
          summary: data.summary || '',
          content: data.content || '',
          date: data.date ? data.date.toString().substring(0, 10) : '',
          location: data.location || '',
          sortOrder: data.sortOrder || 0,
          active: data.active
        });
      },
      error: (err) => {
        console.error('Failed to load news', err);
        this.router.navigate(['/admin/news']);
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.newsForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    const news = this.newsForm.value;

    if (this.isEdit && this.newsId) {
      this.newsService.updateNews(this.newsId, news).subscribe({
        next: () => {
          this.router.navigate(['/admin/news']);
        },
        error: (err) => {
          console.error('Failed to update news', err);
          this.isSubmitting = false;
        }
      });
    } else {
      this.newsService.createNews(news).subscribe({
        next: () => {
          this.router.navigate(['/admin/news']);
        },
        error: (err) => {
          console.error('Failed to create news', err);
          this.isSubmitting = false;
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/admin/news']);
  }
}
