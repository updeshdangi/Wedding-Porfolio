import React, { useState } from 'react';

const images = [
  '/images/img-01.jpg',
  '/images/img-02.jpg',
  '/images/img-04.jpg',
  '/images/img-05.jpg',
  '/images/img-06.jpg',
  '/images/img-07.jpg',
  '/images/img-08.jpg',
];

const Gallery = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  const openModal = (index) => {
    setPhotoIndex(index);
    setIsOpen(true);
  };

  const closeModal = () => setIsOpen(false);

  const prevPhoto = () =>
    setPhotoIndex((photoIndex + images.length - 1) % images.length);

  const nextPhoto = () =>
    setPhotoIndex((photoIndex + 1) % images.length);

  return (
    <section id="gallery" className="gallery">
      <h2>Gallery</h2>
      <div className="gallery-grid">
        {images.map((image, index) => (
          <div
            key={index}
            className="gallery-item"
            onClick={() => openModal(index)}
          >
            <img src={image} alt={`Gallery item ${index + 1}`} />
          </div>
        ))}
      </div>

      {isOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            <img src={images[photoIndex]} alt={`Gallery item ${photoIndex + 1}`} className="modal-img" />
            <div className="modal-nav">
              <button onClick={prevPhoto}>&lt;</button>
              <button onClick={nextPhoto}>&gt;</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;