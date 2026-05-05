import React from 'react';

const GallerySection = () => {
  const images = [
    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1629909614456-6b1c5c94cecc?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&h=400&fit=crop",
    "https://images.unsplash.com/photo-1551076805-e1869033e561?w=400&h=400&fit=crop"
  ];

  return (
    <section className="py-5 bg-white">
      <div className="container py-lg-5">
        <div className="text-center mb-5 reveal">
          <span className="section-subtitle">Our Gallery</span>
          <h2 className="section-title h1">Glimpse Of Our Clinic</h2>
          <div className="section-divider" />
        </div>

        <div className="row g-4">
          {images.map((img, i) => (
            <div key={i} className="col-md-4 col-sm-6 reveal">
              <div className="gallery-item rounded-4 overflow-hidden shadow-sm position-relative">
                <img src={img} alt={`Clinic ${i}`} className="img-fluid w-100 hover-zoom" />
                <div className="gallery-overlay d-flex align-items-center justify-content-center">
                  <span className="text-white fw-bold">CarePlus Clinic</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
