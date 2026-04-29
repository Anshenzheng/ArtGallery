package com.yiyu.artgallery.service;

import com.yiyu.artgallery.entity.ArtworkSeries;
import com.yiyu.artgallery.repository.ArtworkSeriesRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ArtworkSeriesService {

    private final ArtworkSeriesRepository artworkSeriesRepository;

    @Transactional
    public ArtworkSeries createSeries(ArtworkSeries series) {
        return artworkSeriesRepository.save(series);
    }

    @Transactional
    public ArtworkSeries updateSeries(Long id, ArtworkSeries seriesDetails) {
        ArtworkSeries series = artworkSeriesRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("系列不存在"));
        
        series.setName(seriesDetails.getName());
        series.setDescription(seriesDetails.getDescription());
        series.setCoverImage(seriesDetails.getCoverImage());
        series.setSortOrder(seriesDetails.getSortOrder());
        series.setActive(seriesDetails.getActive());
        
        return artworkSeriesRepository.save(series);
    }

    @Transactional
    public void deleteSeries(Long id) {
        ArtworkSeries series = artworkSeriesRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("系列不存在"));
        series.setActive(false);
        artworkSeriesRepository.save(series);
    }

    public List<ArtworkSeries> findAllActive() {
        return artworkSeriesRepository.findByActiveTrueOrderBySortOrderAsc();
    }

    public List<ArtworkSeries> findAll() {
        return artworkSeriesRepository.findAll();
    }

    public Optional<ArtworkSeries> findById(Long id) {
        return artworkSeriesRepository.findById(id);
    }

    public Optional<ArtworkSeries> findActiveById(Long id) {
        return artworkSeriesRepository.findByIdAndActiveTrue(id);
    }
}
