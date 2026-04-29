package com.yiyu.artgallery.service;

import com.yiyu.artgallery.entity.News;
import com.yiyu.artgallery.repository.NewsRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class NewsService {

    private final NewsRepository newsRepository;

    @Transactional
    public News createNews(News news) {
        return newsRepository.save(news);
    }

    @Transactional
    public News updateNews(Long id, News newsDetails) {
        News news = newsRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("新闻不存在"));
        
        news.setTitle(newsDetails.getTitle());
        news.setSubtitle(newsDetails.getSubtitle());
        news.setCategory(newsDetails.getCategory());
        news.setCoverImage(newsDetails.getCoverImage());
        news.setSummary(newsDetails.getSummary());
        news.setContent(newsDetails.getContent());
        news.setDate(newsDetails.getDate());
        news.setLocation(newsDetails.getLocation());
        news.setSortOrder(newsDetails.getSortOrder());
        news.setActive(newsDetails.getActive());
        
        return newsRepository.save(news);
    }

    @Transactional
    public void deleteNews(Long id) {
        News news = newsRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("新闻不存在"));
        news.setActive(false);
        newsRepository.save(news);
    }

    public List<News> findAllActive() {
        return newsRepository.findByActiveTrueOrderBySortOrderAsc();
    }

    public List<News> findAll() {
        return newsRepository.findAll();
    }

    public List<News> findByCategory(News.NewsCategory category) {
        return newsRepository.findByCategoryAndActiveTrueOrderByDateDesc(category);
    }

    public Optional<News> findById(Long id) {
        return newsRepository.findById(id);
    }

    public Optional<News> findActiveById(Long id) {
        return newsRepository.findByIdAndActiveTrue(id);
    }
}
