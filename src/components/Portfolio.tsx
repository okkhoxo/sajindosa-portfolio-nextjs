'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import type { Photo } from '@/types';
import styles from './Portfolio.module.css';

type FilterCategory = 'all' | 'portrait' | 'landscape' | 'street' | 'film';

export default function Portfolio() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [loading, setLoading] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  useEffect(() => {
    fetchPhotos();
  }, []);

  const fetchPhotos = async () => {
    try {
      const response = await fetch('/api/photos');
      const data = await response.json();
      setPhotos(data);
    } catch (error) {
      console.error('Failed to fetch photos:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPhotos = filter === 'all'
    ? photos
    : photos.filter(photo => photo.category === filter);

  return (
    <section id="portfolio" className={styles.portfolio}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.subtitle}>Portfolio</span>
          <h2 className={styles.title}>작품</h2>
          <div className={styles.divider}></div>
        </div>

        <div className={styles.filterButtons}>
          <button
            className={`${styles.filterBtn} ${filter === 'all' ? styles.active : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            className={`${styles.filterBtn} ${filter === 'portrait' ? styles.active : ''}`}
            onClick={() => setFilter('portrait')}
          >
            인물
          </button>
          <button
            className={`${styles.filterBtn} ${filter === 'landscape' ? styles.active : ''}`}
            onClick={() => setFilter('landscape')}
          >
            풍경
          </button>
          <button
            className={`${styles.filterBtn} ${filter === 'street' ? styles.active : ''}`}
            onClick={() => setFilter('street')}
          >
            스트리트
          </button>
          <button
            className={`${styles.filterBtn} ${filter === 'film' ? styles.active : ''}`}
            onClick={() => setFilter('film')}
          >
            필름
          </button>
        </div>

        {loading ? (
          <div className={styles.loading}>Loading...</div>
        ) : (
          <div className={styles.gallery}>
            {filteredPhotos.map((photo) => (
              <div
                key={photo.id}
                className={styles.galleryItem}
                onClick={() => setSelectedPhoto(photo)}
              >
                <div className={styles.imageWrapper}>
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    className={styles.image}
                  />
                  <div className={styles.overlay}>
                    <h3 className={styles.photoTitle}>{photo.title}</h3>
                    <p className={styles.photoCategory}>{photo.category}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredPhotos.length === 0 && !loading && (
          <p className={styles.noPhotos}>아직 사진이 없습니다.</p>
        )}
      </div>

      {selectedPhoto && (
        <div className={styles.lightbox} onClick={() => setSelectedPhoto(null)}>
          <span className={styles.close}>&times;</span>
          <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedPhoto.imageUrl}
              alt={selectedPhoto.title}
              className={styles.lightboxImage}
            />
            <div className={styles.lightboxInfo}>
              <h3>{selectedPhoto.title}</h3>
              <p>{selectedPhoto.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
