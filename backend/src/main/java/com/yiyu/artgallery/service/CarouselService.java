package com.yiyu.artgallery.service;

import com.yiyu.artgallery.entity.Carousel;
import com.yiyu.artgallery.repository.CarouselRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CarouselService {

    private final CarouselRepository carouselRepository;

    @Transactional
    public Carousel createCarousel(Carousel carousel) {
        return carouselRepository.save(carousel);
    }

    @Transactional
    public Carousel updateCarousel(Long id, Carousel carouselDetails) {
        Carousel carousel = carouselRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("轮播不存在"));
        
        carousel.setTitle(carouselDetails.getTitle());
        carousel.setSubtitle(carouselDetails.getSubtitle());
        carousel.setImageUrl(carouselDetails.getImageUrl());
        carousel.setLink(carouselDetails.getLink());
        carousel.setSortOrder(carouselDetails.getSortOrder());
        carousel.setActive(carouselDetails.getActive());
        
        return carouselRepository.save(carousel);
    }

    @Transactional
    public void deleteCarousel(Long id) {
        carouselRepository.deleteById(id);
    }

    public List<Carousel> findAllActive() {
        return carouselRepository.findByActiveTrueOrderBySortOrderAsc();
    }

    public List<Carousel> findAll() {
        return carouselRepository.findAll();
    }

    public Optional<Carousel> findById(Long id) {
        return carouselRepository.findById(id);
    }
}
