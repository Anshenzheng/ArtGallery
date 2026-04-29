package com.yiyu.artgallery.service;

import com.yiyu.artgallery.entity.Artist;
import com.yiyu.artgallery.repository.ArtistRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ArtistService {

    private final ArtistRepository artistRepository;

    @Transactional
    public Artist createArtist(Artist artist) {
        return artistRepository.save(artist);
    }

    @Transactional
    public Artist updateArtist(Long id, Artist artistDetails) {
        Artist artist = artistRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("艺术家不存在"));
        
        artist.setName(artistDetails.getName());
        artist.setAvatar(artistDetails.getAvatar());
        artist.setBio(artistDetails.getBio());
        artist.setExperience(artistDetails.getExperience());
        artist.setEducation(artistDetails.getEducation());
        artist.setAwards(artistDetails.getAwards());
        artist.setSortOrder(artistDetails.getSortOrder());
        artist.setActive(artistDetails.getActive());
        
        return artistRepository.save(artist);
    }

    @Transactional
    public void deleteArtist(Long id) {
        Artist artist = artistRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("艺术家不存在"));
        artist.setActive(false);
        artistRepository.save(artist);
    }

    public List<Artist> findAllActive() {
        return artistRepository.findByActiveTrueOrderBySortOrderAsc();
    }

    public List<Artist> findAll() {
        return artistRepository.findAll();
    }

    public Optional<Artist> findById(Long id) {
        return artistRepository.findById(id);
    }

    public Optional<Artist> findActiveById(Long id) {
        return artistRepository.findByIdAndActiveTrue(id);
    }
}
