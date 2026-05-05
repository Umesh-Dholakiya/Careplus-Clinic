import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaHeartbeat, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, 
  FaFacebook, FaTwitter, FaInstagram, FaWhatsapp, FaArrowRight 
} from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-5 pb-4">
      <div className="container pt-4">
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <div className="d-flex align-items-center gap-2 mb-4">
              <div className="bg-primary rounded-3 d-flex align-items-center justify-content-center" style={{ width: 45, height: 45 }}>
                <FaHeartbeat size={24} color="white" />
              </div>
              <div>
                <h2 className="h4 fw-bold mb-0 text-white">CAREPLUS</h2>
                <p className="small mb-0 text-white-50" style={{ fontSize: '0.7rem', letterSpacing: 2 }}>MULTISPECIALITY CLINIC</p>
              </div>
            </div>
            <p className="text-white-50 mb-4 pe-lg-4">
              Providing world-class healthcare with a personal touch. Our 25+ years of experience 
              ensure you get the best medical attention for your family.
            </p>
            <div className="d-flex gap-3">
              <a href="#" className="footer-social-link"><FaFacebook /></a>
              <a href="#" className="footer-social-link"><FaTwitter /></a>
              <a href="#" className="footer-social-link"><FaInstagram /></a>
              <a href="#" className="footer-social-link"><FaWhatsapp /></a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5 className="fw-bold mb-4">Quick Links</h5>
            <ul className="list-unstyled footer-links">
              <li><Link to="/"><FaArrowRight size={12} className="me-2" /> Home</Link></li>
              <li><Link to="/about"><FaArrowRight size={12} className="me-2" /> About Us</Link></li>
              <li><Link to="/services"><FaArrowRight size={12} className="me-2" /> Services</Link></li>
              <li><Link to="/doctors"><FaArrowRight size={12} className="me-2" /> Our Doctors</Link></li>
              <li><Link to="/contact"><FaArrowRight size={12} className="me-2" /> Contact</Link></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5 className="fw-bold mb-4">Our Services</h5>
            <ul className="list-unstyled footer-links">
              <li><Link to="/services">General Checkup</Link></li>
              <li><Link to="/services">Diabetes Management</Link></li>
              <li><Link to="/services">Hypertension Care</Link></li>
              <li><Link to="/services">Pediatrics</Link></li>
              <li><Link to="/services">Vaccinations</Link></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5 className="fw-bold mb-4">Contact Info</h5>
            <ul className="list-unstyled footer-contact">
              <li className="d-flex gap-3 mb-3">
                <FaMapMarkerAlt className="text-primary mt-1" />
                <span className="text-white-50">123 Health Ave, Medical District, Mumbai, 400001</span>
              </li>
              <li className="d-flex gap-3 mb-3">
                <FaPhoneAlt className="text-primary mt-1" />
                <span className="text-white-50">+91 98765 43210</span>
              </li>
              <li className="d-flex gap-3">
                <FaEnvelope className="text-primary mt-1" />
                <span className="text-white-50">careplus@clinic.com</span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-5 border-secondary" />

        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start">
            <p className="mb-0 text-white-50 small">&copy; 2026 CarePlus Clinic. All rights reserved.</p>
          </div>
          <div className="col-md-6 text-center text-md-end mt-3 mt-md-0">
            <div className="small text-white-50">
              <Link to="/privacy-policy" className="text-decoration-none text-white-50 me-3">Privacy Policy</Link>
              <Link to="/terms-of-service" className="text-decoration-none text-white-50">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
