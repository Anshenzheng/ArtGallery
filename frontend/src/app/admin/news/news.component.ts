import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NewsService } from '../../services/news.service';
import { News, NewsCategoryLabel } from '../../models/news';

@Component({
  selector: 'app-admin-news',
  template: `
    <div class="admin-news">
      <div class="page-header">
        <h1 class="page-title">新闻管理</h1>
        <button routerLink="/admin/news/create" class="btn btn-primary">+ 发布新闻</button>
      </div>

      <div class="admin-card" *ngIf="!isLoading">
        <table class="admin-table" *ngIf="newsList.length > 0">
          <thead>
            <tr>
              <th>标题</th>
              <th>分类</th>
              <th>日期</th>
              <th>状态</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let item of newsList">
              <td>{{ item.title }}</td>
              <td>{{ getCategoryLabel(item.category) }}</td>
              <td>{{ item.date ? (item.date | date: 'yyyy-MM-dd') : '-' }}</td>
              <td>
                <span class="badge" [class.active]="item.active">
                  {{ item.active ? '启用' : '禁用' }}
                </span>
              </td>
              <td>
                <div class="action-buttons">
                  <button class="action-btn edit" (click)="editNews(item.id)">编辑</button>
                  <button class="action-btn delete" (click)="deleteNews(item.id)">删除</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <div class="empty-state" *ngIf="newsList.length === 0">
          <p>暂无新闻</p>
        </div>
      </div>

      <div class="loading" *ngIf="isLoading">加载中...</div>
    </div>
  `,
  styles: [`
    .admin-news { max-width: 100%; }
    .page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
    .page-title { font-family: 'Noto Serif SC', serif; font-size: 1.5rem; }
    .badge { display: inline-block; padding: 4px 12px; font-size: 0.75rem; border-radius: 2px; background-color: var(--light-gray); color: var(--secondary-color); }
    .badge.active { background-color: #dcfce7; color: #166534; }
    .empty-state { text-align: center; padding: 60px 0; color: var(--secondary-color); }
    .loading { text-align: center; padding: 60px 0; color: var(--secondary-color); }
    @media (max-width: 768px) { .page-header { flex-direction: column; align-items: flex-start; gap: 16px; } }
  `]
})
export class AdminNewsComponent implements OnInit {
  newsList: News[] = [];
  isLoading = true;

  constructor(
    private router: Router,
    private newsService: NewsService
  ) { }

  ngOnInit(): void {
    this.loadNews();
  }

  loadNews(): void {
    this.newsService.getAllNews().subscribe({
      next: (data) => {
        this.newsList = data;
      },
      error: (err) => {
        console.error('Failed to load news', err);
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  getCategoryLabel(category: string): string {
    const cat = category as any;
    return NewsCategoryLabel[cat] || category;
  }

  editNews(id: number): void {
    this.router.navigate(['/admin/news/edit', id]);
  }

  deleteNews(id: number): void {
    if (confirm('确定要删除这条新闻吗？')) {
      this.newsService.deleteNews(id).subscribe({
        next: () => {
          this.loadNews();
        },
        error: (err) => {
          console.error('Failed to delete news', err);
        }
      });
    }
  }
}
