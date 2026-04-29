package com.yiyu.artgallery.repository;

import com.yiyu.artgallery.entity.Artist;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ArtistRepository extends JpaRepository<Artist, Long> {
    List<Artist> findByActiveTrueOrderBySortOrderAsc();
    Optional<Artist> findByIdAndActiveTrue(Long id);
}
