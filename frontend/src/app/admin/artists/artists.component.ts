import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ArtistService } from '../../services/artist.service';
import { Artist } from '../../models/artist';

@Component({
  selector: 'app-admin-artists',
  template: `
    <div class="admin-artists">
      <div class="page-header">
        <h1 class="page-title">艺术家管理</h1>
      </div>

      <div class="admin-card" *ngIf="!isLoading">
        <form [formGroup]="artistForm" (ngSubmit)="onSubmit()" class="add-form">
          <h3 class="form-title">{{ isEdit ? '编辑艺术家' : '添加艺术家' }}</h3>
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label">艺术家姓名 *</label>
              <input type="text" formControlName="name" class="form-input" placeholder="请输入姓名">
            </div>
            <div class="form-group">
              <label class="form-label">排序</label>
              <input type="number" formControlName="sortOrder" class="form-input">
            </div>
            <div class="form-group full-width">
              <label class="form-label">简介</label>
              <textarea formControlName="bio" class="form-input form-textarea" placeholder="请输入艺术家简介"></textarea>
            </div>
            <div class="form-group full-width">
              <label class="form-label">展览经历</label>
              <textarea formControlName="experience" class="form-input form-textarea" placeholder="请输入展览经历"></textarea>
            </div>
            <div class="form-group full-width">
              <label class="form-label">教育背景</label>
              <textarea formControlName="education" class="form-input form-textarea" placeholder="请输入教育背景"></textarea>
            </div>
            <div class="form-group full-width">
              <label class="form-label">获奖荣誉</label>
              <textarea formControlName="awards" class="form-input form-textarea" placeholder="请输入获奖荣誉"></textarea>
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

        <div class="artist-list" *ngIf="artists.length > 0">
          <h3 class="list-title">已有艺术家</h3>
          <table class="admin-table">
            <thead>
              <tr>
                <th>姓名</th>
                <th>排序</th>
                <th>状态</th>
                <th>操作</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let artist of artists">
                <td>{{ artist.name }}</td>
                <td>{{ artist.sortOrder }}</td>
                <td>
                  <span class="badge" [class.active]="artist.active">
                    {{ artist.active ? '启用' : '禁用' }}
                  </span>
                </td>
                <td>
                  <div class="action-buttons">
                    <button class="action-btn edit" (click)="editArtist(artist)">编辑</button>
                    <button class="action-btn delete" (click)="deleteArtist(artist.id)">删除</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="empty-state" *ngIf="artists.length === 0">
          <p>暂无艺术家</p>
        </div>
      </div>

      <div class="loading" *ngIf="isLoading">加载中...</div>
    </div>
  `,
  styles: [`
    .admin-artists { max-width: 900px; }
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
      next: (data) => {
        this.artists = data;
      },
      error: (err) => {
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
    const artist = this.artistForm.value;

    if (this.isEdit && this.editId) {
      this.artistService.updateArtist(this.editId, artist).subscribe({
        next: () => {
          this.resetForm();
          this.loadArtists();
        },
        error: (err) => {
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
        error: (err) => {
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
        error: (err) => {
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
