import React from 'react';
import ContactSection from '../components/home/ContactSection';
import AppointmentSection from '../components/home/AppointmentSection';

const Contact = () => {
  return (
    <div className="pt-5">
      <section className="py-5 bg-primary text-white text-center mt-5">
        <div className="container py-4">
          <h1 className="display-4 fw-bold">Contact Us</h1>
          <p className="lead">We are here to help you 24/7</p>
        </div>
      </section>
      <ContactSection />
      <AppointmentSection />
    </div>
  );
};

export default Contact;
