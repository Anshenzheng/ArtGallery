package com.yiyu.artgallery.controller;

import com.yiyu.artgallery.entity.*;
import com.yiyu.artgallery.service.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/public")
@RequiredArgsConstructor
public class PublicController {

    private final CarouselService carouselService;
    private final ArtworkService artworkService;
    private final ArtworkSeriesService seriesService;
    private final ArtistService artistService;
    private final NewsService newsService;

    @GetMapping("/carousels")
    public List<Carousel> getCarousels() {
        return carouselService.findAllActive();
    }

    @GetMapping("/featured")
    public List<Artwork> getFeaturedArtworks() {
        return artworkService.findFeatured();
    }

    @GetMapping("/artworks")
    public List<Artwork> getActiveArtworks() {
        return artworkService.findAllActive();
    }

    @GetMapping("/artworks/{id}")
    public ResponseEntity<Artwork> getArtwork(@PathVariable Long id) {
        return artworkService.findActiveById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/series")
    public List<ArtworkSeries> getSeries() {
        return seriesService.findAllActive();
    }

    @GetMapping("/series/{id}")
    public ResponseEntity<ArtworkSeries> getSeries(@PathVariable Long id) {
        return seriesService.findActiveById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/series/{seriesId}/artworks")
    public List<Artwork> getArtworksBySeries(@PathVariable Long seriesId) {
        return artworkService.findBySeries(seriesId);
    }

    @GetMapping("/artists")
    public List<Artist> getActiveArtists() {
        return artistService.findAllActive();
    }

    @GetMapping("/artists/{id}")
    public ResponseEntity<Artist> getArtist(@PathVariable Long id) {
        return artistService.findActiveById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/news")
    public List<News> getActiveNews() {
        return newsService.findAllActive();
    }

    @GetMapping("/news/{id}")
    public ResponseEntity<News> getNews(@PathVariable Long id) {
        return newsService.findActiveById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/news/category/{category}")
    public List<News> getNewsByCategory(@PathVariable String category) {
        News.NewsCategory newsCategory = News.NewsCategory.valueOf(category.toUpperCase());
        return newsService.findByCategory(newsCategory);
    }
}
