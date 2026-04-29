import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class AdminLayoutComponent {
  isSidebarOpen = true;
  currentUser: string | null = null;

  menuItems = [
    { path: '/admin/dashboard', label: '仪表盘', icon: 'dashboard' },
    { path: '/admin/artworks', label: '作品管理', icon: 'artwork' },
    { path: '/admin/series', label: '系列管理', icon: 'series' },
    { path: '/admin/artists', label: '艺术家管理', icon: 'artist' },
    { path: '/admin/news', label: '新闻管理', icon: 'news' },
    { path: '/admin/carousels', label: '轮播图管理', icon: 'carousel' }
  ];

  constructor(
    private router: Router,
    private authService: AuthService
  ) {
    this.currentUser = this.authService.currentUserValue?.username || null;
  }

  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/admin/login']);
  }

  isActive(path: string): boolean {
    return this.router.url === path;
  }
}
