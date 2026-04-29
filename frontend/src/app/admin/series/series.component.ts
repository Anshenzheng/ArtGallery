import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ArtworkSeriesService } from '../../services/artwork.service';
import { ArtworkSeries } from '../../models/artwork-series';

@Component({
  selector: 'app-admin-series',
  template: `
    <div class="admin-series">
      <div class="page-header">
        <h1 class="page-title">系列管理</h1>
      </div>

      <div class="admin-card" *ngIf="!isLoading">
        <form [formGroup]="seriesForm" (ngSubmit)="onSubmit()" class="add-form">
          <h3 class="form-title">{{ isEdit ? '编辑系列' : '添加系列' }}</h3>
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label">系列名称 *</label>
              <input type="text" formControlName="name" class="form-input" placeholder="请输入系列名称">
            </div>
            <div class="form-group">
              <label class="form-label">排序</label>
              <input type="number" formControlName="sortOrder" class="form-input">
            </div>
            <div class="form-group full-width">
              <label class="form-label">描述</label>
              <textarea formControlName="description" class="form-input form-textarea" placeholder="请输入系列描述"></textarea>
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

        <div class="series-list" *ngIf="seriesList.length > 0">
          <h3 class="list-title">已有系列</h3>
          <table class="admin-table">
            <thead>
              <tr>
                <th>名称</th>
                <th>排序</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let series of seriesList">
                <td>{{ series.name }}</td>
                <td>{{ series.sortOrder }}</td>
                <td>
                  <span class="badge" [class.active]="series.active">
                    {{ series.active ? '启用' : '禁用' }}
                  </span>
                </td>
                <td>
                  <div class="action-buttons">
                    <button class="action-btn edit" (click)="editSeries(series)">编辑</button>
                    <button class="action-btn delete" (click)="deleteSeries(series.id)">删除</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="empty-state" *ngIf="seriesList.length === 0">
          <p>暂无系列</p>
        </div>
      </div>

      <div class="loading" *ngIf="isLoading">加载中...</div>
    </div>
  `,
  styles: [`
    .admin-series { max-width: 900px; }
    .page-header { margin-bottom: 24px; }
    .page-title { font-family: 'Noto Serif SC', serif; font-size: 1.5rem; }
    .add-form { margin-bottom: 40px; padding-bottom: 40px; border-bottom: 1px solid var(--border-color); }
    .form-title { font-size: 1.1rem; margin-bottom: 20px; }
    .form-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
    .form-group.full-width { grid-column: span 2; }
    .form-group.checkbox-group { grid-column: span 2; display: flex; gap: 32px; align-items: center; }
    .checkbox-label { display: flex; align-items: center; gap: 8px; cursor: pointer; }
    .form-actions { display: flex; gap: 12px; justify-content: flex-end; margin-top: 20px; }
    .list-title { font-size: 1.1rem; margin-bottom: 16px; }
    .badge { display: inline-block; padding: 4px 12px; font-size: 0.75rem; border-radius: 2px; background-color: var(--light-gray); color: var(--secondary-color); }
    .badge.active { background-color: #dcfce7; color: #166534; }
    .empty-state { text-align: center; padding: 40px 0; color: var(--secondary-color); }
    .loading { text-align: center; padding: 60px 0; color: var(--secondary-color); }
    @media (max-width: 768px) { .form-grid { grid-template-columns: 1fr; } .form-group.full-width, .form-group.checkbox-group { grid-column: span 1; } }
  `]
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
    private seriesService: ArtworkSeriesService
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
    this.seriesService.getAllSeries().subscribe({
      next: (data) => {
        this.seriesList = data;
      },
      error: (err) => {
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
    const series = this.seriesForm.value;

    if (this.isEdit && this.editId) {
      this.seriesService.updateSeries(this.editId, series).subscribe({
        next: () => {
          this.resetForm();
          this.loadSeries();
        },
        error: (err) => {
          console.error('Failed to update series', err);
          this.isSubmitting = false;
        }
      });
    } else {
      this.seriesService.createSeries(series).subscribe({
        next: () => {
          this.resetForm();
          this.loadSeries();
        },
        error: (err) => {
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
      this.seriesService.deleteSeries(id).subscribe({
        next: () => {
          this.loadSeries();
        },
        error: (err) => {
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
