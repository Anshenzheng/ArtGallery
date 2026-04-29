import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { NewsService } from '../../services/news.service';
import { News, NewsCategory, NewsCategoryLabel } from '../../models/news';

@Component({
  selector: 'app-admin-news',
  templateUrl: './news.component.html',
  styleUrls: ['./news.component.scss']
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
      next: (data: News[]) => {
        this.newsList = data;
      },
      error: (err: HttpErrorResponse) => {
        console.error('Failed to load news', err);
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  getCategoryLabel(category: NewsCategory): string {
    return NewsCategoryLabel[category] || category;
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
        error: (err: HttpErrorResponse) => {
          console.error('Failed to delete news', err);
        }
      });
    }
  }
}
