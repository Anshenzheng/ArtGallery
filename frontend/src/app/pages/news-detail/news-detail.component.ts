import { Component, OnInit, SecurityContext } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { HttpErrorResponse } from '@angular/common/http';
import { NewsService } from '../../services/news.service';
import { News, NewsCategory, NewsCategoryLabel } from '../../models/news';

@Component({
  selector: 'app-news-detail',
  templateUrl: './news-detail.component.html',
  styleUrls: ['./news-detail.component.scss']
})
export class NewsDetailComponent implements OnInit {
  news: News | null = null;
  isLoading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private newsService: NewsService,
    private sanitizer: DomSanitizer
  ) { }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      this.loadNews(id);
    });
  }

  loadNews(id: number): void {
    this.isLoading = true;
    
    this.newsService.getNews(id).subscribe({
      next: (data: News) => {
        this.news = data;
      },
      error: (err: HttpErrorResponse) => {
        console.error('Failed to load news', err);
        this.router.navigate(['/news']);
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  getCategoryLabel(category: NewsCategory): string {
    return NewsCategoryLabel[category] || category;
  }

  formatText(text: string): SafeHtml {
    const formatted = text.replace(/\n/g, '<br>');
    return this.sanitizer.sanitize(SecurityContext.HTML, formatted) || '';
  }

  goBack(): void {
    this.router.navigate(['/news']);
  }
}
