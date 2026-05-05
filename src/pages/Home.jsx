import React from 'react';
import HeroSection from '../components/home/HeroSection';
import ServicesSection from '../components/home/ServicesSection';
import WhyChooseUs from '../components/home/WhyChooseUs';
import DoctorProfile from '../components/home/DoctorProfile';
import AppointmentSection from '../components/home/AppointmentSection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import FAQSection from '../components/home/FAQSection';
import GallerySection from '../components/home/GallerySection';
import ContactSection from '../components/home/ContactSection';

const Home = () => {
  return (
    <>
      <HeroSection />
      <ServicesSection limit={3} />
      <WhyChooseUs />
      <DoctorProfile />
      <AppointmentSection />
      <TestimonialsSection />
      <FAQSection />
      <GallerySection />
      <ContactSection />
    </>
  );
};

export default Home;
