package com.yiyu.artgallery.controller;

import com.yiyu.artgallery.entity.*;
import com.yiyu.artgallery.service.*;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final CarouselService carouselService;
    private final ArtworkService artworkService;
    private final ArtworkSeriesService seriesService;
    private final ArtistService artistService;
    private final NewsService newsService;

    @GetMapping("/carousels")
    public List<Carousel> getAllCarousels() {
        return carouselService.findAll();
    }

    @PostMapping("/carousels")
    public Carousel createCarousel(@RequestBody Carousel carousel) {
        return carouselService.createCarousel(carousel);
    }

    @PutMapping("/carousels/{id}")
    public Carousel updateCarousel(@PathVariable Long id, @RequestBody Carousel carousel) {
        return carouselService.updateCarousel(id, carousel);
    }

    @DeleteMapping("/carousels/{id}")
    public ResponseEntity<Void> deleteCarousel(@PathVariable Long id) {
        carouselService.deleteCarousel(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/artworks")
    public List<Artwork> getAllArtworks() {
        return artworkService.findAll();
    }

    @PostMapping("/artworks")
    public Artwork createArtwork(@RequestBody Artwork artwork) {
        return artworkService.createArtwork(artwork);
    }

    @PutMapping("/artworks/{id}")
    public Artwork updateArtwork(@PathVariable Long id, @RequestBody Artwork artwork) {
        return artworkService.updateArtwork(id, artwork);
    }

    @DeleteMapping("/artworks/{id}")
    public ResponseEntity<Void> deleteArtwork(@PathVariable Long id) {
        artworkService.deleteArtwork(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/series")
    public List<ArtworkSeries> getAllSeries() {
        return seriesService.findAll();
    }

    @PostMapping("/series")
    public ArtworkSeries createSeries(@RequestBody ArtworkSeries series) {
        return seriesService.createSeries(series);
    }

    @PutMapping("/series/{id}")
    public ArtworkSeries updateSeries(@PathVariable Long id, @RequestBody ArtworkSeries series) {
        return seriesService.updateSeries(id, series);
    }

    @DeleteMapping("/series/{id}")
    public ResponseEntity<Void> deleteSeries(@PathVariable Long id) {
        seriesService.deleteSeries(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/artists")
    public List<Artist> getAllArtists() {
        return artistService.findAll();
    }

    @PostMapping("/artists")
    public Artist createArtist(@RequestBody Artist artist) {
        return artistService.createArtist(artist);
    }

    @PutMapping("/artists/{id}")
    public Artist updateArtist(@PathVariable Long id, @RequestBody Artist artist) {
        return artistService.updateArtist(id, artist);
    }

    @DeleteMapping("/artists/{id}")
    public ResponseEntity<Void> deleteArtist(@PathVariable Long id) {
        artistService.deleteArtist(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/news")
    public List<News> getAllNews() {
        return newsService.findAll();
    }

    @PostMapping("/news")
    public News createNews(@RequestBody News news) {
        return newsService.createNews(news);
    }

    @PutMapping("/news/{id}")
    public News updateNews(@PathVariable Long id, @RequestBody News news) {
        return newsService.updateNews(id, news);
    }

    @DeleteMapping("/news/{id}")
    public ResponseEntity<Void> deleteNews(@PathVariable Long id) {
        newsService.deleteNews(id);
        return ResponseEntity.ok().build();
    }
}
