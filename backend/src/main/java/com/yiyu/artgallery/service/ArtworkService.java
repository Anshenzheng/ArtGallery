package com.yiyu.artgallery.service;

import com.yiyu.artgallery.entity.Artwork;
import com.yiyu.artgallery.entity.ArtworkSeries;
import com.yiyu.artgallery.repository.ArtworkRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ArtworkService {

    private final ArtworkRepository artworkRepository;
    private final ArtworkSeriesService seriesService;
    private final ArtistService artistService;

    @Transactional
    public Artwork createArtwork(Artwork artwork) {
        return artworkRepository.save(artwork);
    }

    @Transactional
    public Artwork updateArtwork(Long id, Artwork artworkDetails) {
        Artwork artwork = artworkRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("作品不存在"));
        
        artwork.setTitle(artworkDetails.getTitle());
        artwork.setImageUrl(artworkDetails.getImageUrl());
        artwork.setDescription(artworkDetails.getDescription());
        artwork.setYear(artworkDetails.getYear());
        artwork.setMedium(artworkDetails.getMedium());
        artwork.setSize(artworkDetails.getSize());
        artwork.setSeries(artworkDetails.getSeries());
        artwork.setArtist(artworkDetails.getArtist());
        artwork.setSortOrder(artworkDetails.getSortOrder());
        artwork.setActive(artworkDetails.getActive());
        artwork.setFeatured(artworkDetails.getFeatured());
        
        return artworkRepository.save(artwork);
    }

    @Transactional
    public void deleteArtwork(Long id) {
        Artwork artwork = artworkRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("作品不存在"));
        artwork.setActive(false);
        artworkRepository.save(artwork);
    }

    public List<Artwork> findAllActive() {
        return artworkRepository.findByActiveTrueOrderBySortOrderAsc();
    }

    public List<Artwork> findAll() {
        return artworkRepository.findAll();
    }

    public List<Artwork> findBySeries(Long seriesId) {
        ArtworkSeries series = seriesService.findById(seriesId)
                .orElseThrow(() -> new RuntimeException("系列不存在"));
        return artworkRepository.findBySeriesAndActiveTrueOrderBySortOrderAsc(series);
    }

    public List<Artwork> findFeatured() {
        return artworkRepository.findByFeaturedTrueAndActiveTrueOrderBySortOrderAsc();
    }

    public Optional<Artwork> findById(Long id) {
        return artworkRepository.findById(id);
    }

    public Optional<Artwork> findActiveById(Long id) {
        return artworkRepository.findByIdAndActiveTrue(id);
    }
}
