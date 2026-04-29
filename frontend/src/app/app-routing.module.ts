import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';

import { HomeComponent } from './pages/home/home.component';
import { ArtworksComponent } from './pages/artworks/artworks.component';
import { ArtworkDetailComponent } from './pages/artwork-detail/artwork-detail.component';
import { ArtistComponent } from './pages/artist/artist.component';
import { NewsComponent } from './pages/news/news.component';
import { NewsDetailComponent } from './pages/news-detail/news-detail.component';
import { AboutComponent } from './pages/about/about.component';

import { AdminLoginComponent } from './admin/login/login.component';
import { AdminLayoutComponent } from './admin/layout/layout.component';
import { AdminDashboardComponent } from './admin/dashboard/dashboard.component';
import { AdminArtworksComponent } from './admin/artworks/artworks.component';
import { AdminArtworkEditComponent } from './admin/artwork-edit/artwork-edit.component';
import { AdminSeriesComponent } from './admin/series/series.component';
import { AdminArtistsComponent } from './admin/artists/artists.component';
import { AdminNewsComponent } from './admin/news/news.component';
import { AdminNewsEditComponent } from './admin/news-edit/news-edit.component';
import { AdminCarouselsComponent } from './admin/carousels/carousels.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'artworks', component: ArtworksComponent },
  { path: 'artworks/:id', component: ArtworkDetailComponent },
  { path: 'artist', component: ArtistComponent },
  { path: 'news', component: NewsComponent },
  { path: 'news/:id', component: NewsDetailComponent },
  { path: 'about', component: AboutComponent },
  
  { path: 'admin/login', component: AdminLoginComponent },
  { 
    path: 'admin', 
    component: AdminLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'artworks', component: AdminArtworksComponent },
      { path: 'artworks/create', component: AdminArtworkEditComponent },
      { path: 'artworks/edit/:id', component: AdminArtworkEditComponent },
      { path: 'series', component: AdminSeriesComponent },
      { path: 'artists', component: AdminArtistsComponent },
      { path: 'news', component: AdminNewsComponent },
      { path: 'news/create', component: AdminNewsEditComponent },
      { path: 'news/edit/:id', component: AdminNewsEditComponent },
      { path: 'carousels', component: AdminCarouselsComponent }
    ]
  },
  
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
