package com.yiyu.artgallery.repository;

import com.yiyu.artgallery.entity.News;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface NewsRepository extends JpaRepository<News, Long> {
    List<News> findByActiveTrueOrderBySortOrderAsc();
    List<News> findByCategoryAndActiveTrueOrderByDateDesc(News.NewsCategory category);
    Optional<News> findByIdAndActiveTrue(Long id);
}
