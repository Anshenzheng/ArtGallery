package com.yiyu.artgallery.repository;

import com.yiyu.artgallery.entity.Artwork;
import com.yiyu.artgallery.entity.ArtworkSeries;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ArtworkRepository extends JpaRepository<Artwork, Long> {
    List<Artwork> findByActiveTrueOrderBySortOrderAsc();
    List<Artwork> findBySeriesAndActiveTrueOrderBySortOrderAsc(ArtworkSeries series);
    List<Artwork> findByFeaturedTrueAndActiveTrueOrderBySortOrderAsc();
    Optional<Artwork> findByIdAndActiveTrue(Long id);
}
