import { Component, OnInit } from '@angular/core';
import { NewsService } from '../../services/news.service';
import { News, NewsCategory, NewsCategoryLabel } from '../../models/news';

@Component({
  selector: 'app-news',
  templateUrl: './news.component.html',
  styleUrls: ['./news.component.scss']
})
export class NewsComponent implements OnInit {
  allNews: News[] = [];
  filteredNews: News[] = [];
  selectedCategory: NewsCategory | null = null;
  isLoading = true;

  categories = [
    { value: null, label: '全部' },
    { value: NewsCategory.EXHIBITION, label: NewsCategoryLabel[NewsCategory.EXHIBITION] },
    { value: NewsCategory.MEDIA, label: NewsCategoryLabel[NewsCategory.MEDIA] },
    { value: NewsCategory.EVENT, label: NewsCategoryLabel[NewsCategory.EVENT] }
  ];

  constructor(private newsService: NewsService) { }

  ngOnInit(): void {
    this.loadNews();
  }

  loadNews(): void {
    this.newsService.getActiveNews().subscribe({
      next: (data) => {
        this.allNews = data;
        this.filteredNews = data;
      },
      error: (err) => {
        console.error('Failed to load news', err);
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }

  selectCategory(category: NewsCategory | null): void {
    this.selectedCategory = category;
    
    if (!category) {
      this.filteredNews = this.allNews;
    } else {
      this.filteredNews = this.allNews.filter(
        news => news.category === category
      );
    }
  }

  isSelected(category: NewsCategory | null): boolean {
    if (!category) {
      return !this.selectedCategory;
    }
    return this.selectedCategory === category;
  }
}
