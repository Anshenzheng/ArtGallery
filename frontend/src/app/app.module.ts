import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AuthInterceptor } from './interceptors/auth.interceptor';

import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { CarouselComponent } from './components/carousel/carousel.component';
import { ArtworkCardComponent } from './components/artwork-card/artwork-card.component';
import { NewsCardComponent } from './components/news-card/news-card.component';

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

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    CarouselComponent,
    ArtworkCardComponent,
    NewsCardComponent,
    HomeComponent,
    ArtworksComponent,
    ArtworkDetailComponent,
    ArtistComponent,
    NewsComponent,
    NewsDetailComponent,
    AboutComponent,
    AdminLoginComponent,
    AdminLayoutComponent,
    AdminDashboardComponent,
    AdminArtworksComponent,
    AdminArtworkEditComponent,
    AdminSeriesComponent,
    AdminArtistsComponent,
    AdminNewsComponent,
    AdminNewsEditComponent,
    AdminCarouselsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
