import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

const ContactSection = () => {
  return (
    <section id="contact" className="py-5 bg-white">
      <div className="container py-lg-5">
        <div className="row g-5">
          <div className="col-lg-6 reveal">
            <span className="section-subtitle">Contact Us</span>
            <h2 className="section-title h1 mb-4">Get In Touch With Us</h2>
            <p className="text-muted lead mb-5">
              Have questions or need medical advice? Reach out to us. 
              Our team is here to assist you with all your healthcare needs.
            </p>

            <div className="row g-4">
              <div className="col-sm-6">
                <div className="d-flex align-items-start gap-3">
                  <div className="bg-primary bg-opacity-10 p-3 rounded-3 text-primary">
                    <FaPhoneAlt size={20} />
                  </div>
                  <div>
                    <h5 className="fw-bold mb-1">Phone</h5>
                    <p className="text-muted small">+91 98765 43210</p>
                  </div>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="d-flex align-items-start gap-3">
                  <div className="bg-success bg-opacity-10 p-3 rounded-3 text-success">
                    <FaEnvelope size={20} />
                  </div>
                  <div>
                    <h5 className="fw-bold mb-1">Email</h5>
                    <p className="text-muted small">careplus@clinic.com</p>
                  </div>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="d-flex align-items-start gap-3">
                  <div className="bg-warning bg-opacity-10 p-3 rounded-3 text-warning">
                    <FaMapMarkerAlt size={20} />
                  </div>
                  <div>
                    <h5 className="fw-bold mb-1">Location</h5>
                    <p className="text-muted small">Mumbai, India</p>
                  </div>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="d-flex align-items-start gap-3">
                  <div className="bg-info bg-opacity-10 p-3 rounded-3 text-info">
                    <FaClock size={20} />
                  </div>
                  <div>
                    <h5 className="fw-bold mb-1">Timing</h5>
                    <p className="text-muted small">10 AM - 9 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-4 overflow-hidden shadow-sm border" style={{ height: 300 }}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.621213386927!2d72.825827614901!3d19.03632948710344!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ced0fd4757ed%3A0xc6641e786b3651!2sLilavati%20Hospital%20And%20Research%20Centre!5e0!3m2!1sen!2sin!4v1625123456789!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy"
                title="Clinic Location"
              ></iframe>
            </div>
          </div>

          <div className="col-lg-6 reveal">
            <div className="bg-light p-4 p-lg-5 rounded-4 shadow-sm h-100">
              <h3 className="fw-bold mb-4">Send Us A Message</h3>
              <form className="row g-3">
                <div className="col-md-6">
                  <input type="text" className="form-control py-3" placeholder="First Name" required />
                </div>
                <div className="col-md-6">
                  <input type="text" className="form-control py-3" placeholder="Last Name" required />
                </div>
                <div className="col-12">
                  <input type="email" className="form-control py-3" placeholder="Email Address" required />
                </div>
                <div className="col-12">
                  <input type="text" className="form-control py-3" placeholder="Subject" />
                </div>
                <div className="col-12">
                  <textarea className="form-control py-3" rows="5" placeholder="Your Message" required></textarea>
                </div>
                <div className="col-12">
                  <button type="submit" className="btn btn-primary w-100 py-3 fw-bold rounded-3 shadow-sm">
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
