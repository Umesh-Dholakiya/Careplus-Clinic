import React from 'react';
import ServicesSection from '../components/home/ServicesSection';
import FAQSection from '../components/home/FAQSection';

const Services = () => {
  return (
    <div className="pt-5">
      <section className="py-5 bg-primary text-white text-center mt-5">
        <div className="container py-4">
          <h1 className="display-4 fw-bold">Our Services</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><a href="/" className="text-white-50">Home</a></li>
              <li className="breadcrumb-item active text-white" aria-current="page">Services</li>
            </ol>
          </nav>
        </div>
      </section>
      <ServicesSection />
      <FAQSection />
    </div>
  );
};

export default Services;
