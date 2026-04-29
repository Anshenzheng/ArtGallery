package com.yiyu.artgallery.repository;

import com.yiyu.artgallery.entity.ArtworkSeries;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ArtworkSeriesRepository extends JpaRepository<ArtworkSeries, Long> {
    List<ArtworkSeries> findByActiveTrueOrderBySortOrderAsc();
    Optional<ArtworkSeries> findByIdAndActiveTrue(Long id);
}
