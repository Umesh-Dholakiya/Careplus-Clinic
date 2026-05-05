import React from 'react';
import WhyChooseUs from '../components/home/WhyChooseUs';
import DoctorProfile from '../components/home/DoctorProfile';
import GallerySection from '../components/home/GallerySection';

const About = () => {
  return (
    <div className="pt-5">
      <section className="py-5 bg-primary text-white text-center mt-5">
        <div className="container py-4">
          <h1 className="display-4 fw-bold">About CarePlus</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><a href="/" className="text-white-50">Home</a></li>
              <li className="breadcrumb-item active text-white" aria-current="page">About Us</li>
            </ol>
          </nav>
        </div>
      </section>
      <WhyChooseUs />
      <DoctorProfile />
      <GallerySection />
    </div>
  );
};

export default About;
