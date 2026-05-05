import React from 'react';
import { FaShieldAlt, FaCalendarAlt, FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section id="home" className="min-vh-100 position-relative overflow-hidden d-flex align-items-center pt-5" style={{ background: 'linear-gradient(135deg, #1a6fc4 0%, #0d4a82 100%)' }}>
      {/* Background Pattern */}
      <div className="position-absolute inset-0 opacity-10" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`, inset: 0 }} />

      <div className="container position-relative z-2">
        <div className="row align-items-center g-5">
          {/* Left Content */}
          <div className="col-lg-6">
            <div className="animate-fadeInUp delay-1 d-inline-flex align-items-center gap-2 px-3 py-2 bg-white bg-opacity-10 rounded-pill mb-4 border border-white border-opacity-10 backdrop-blur">
              <FaShieldAlt size={14} color="#2ecc71" />
              <span className="text-white small fw-medium">Trusted Healthcare Since 1999</span>
            </div>

            <h1 className="animate-fadeInUp delay-2 display-3 fw-bolder text-white mb-3">
              Your Health,<br />
              <span style={{ color: '#2ecc71' }}>Our Priority</span>
            </h1>

            <p className="animate-fadeInUp delay-3 lead text-white-50 mb-5 max-w-500">
              Experience 25+ years of trusted medical care with Dr. Rajesh Mehta. 
              Comprehensive healthcare services for you and your family.
            </p>

            <div className="animate-fadeInUp delay-4 d-flex flex-wrap gap-3">
              <Link to="/contact" className="btn btn-secondary-custom btn-lg rounded-pill shadow-lg d-flex align-items-center gap-2">
                <FaCalendarAlt /> Book Appointment
              </Link>
              <Link to="/services" className="btn btn-outline-light btn-lg rounded-pill d-flex align-items-center gap-2">
                Our Services <FaArrowRight size={14} />
              </Link>
            </div>

            {/* Stats */}
            <div className="animate-fadeInUp delay-5 row mt-5 pt-4 border-top border-white border-opacity-10">
              {[
                { value: '25+', label: 'Years Experience' },
                { value: '15K+', label: 'Patients Treated' },
                { value: '98%', label: 'Success Rate' }
              ].map((stat, i) => (
                <div key={i} className="col-4">
                  <div className="h3 fw-bold text-white mb-0">{stat.value}</div>
                  <div className="small text-white-50">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="col-lg-6 d-none d-lg-flex justify-content-center animate-slideInRight delay-3 position-relative">
            <div className="position-absolute bg-white bg-opacity-5 rounded-circle border border-white border-opacity-10" style={{ width: 450, height: 450, top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
            <img
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&h=600&fit=crop&crop=face"
              alt="Dr. Rajesh Mehta"
              className="img-fluid rounded-custom shadow-lg position-relative z-2"
              style={{ borderRadius: '30px 30px 30px 100px', maxWidth: '80%', border: '5px solid rgba(255,255,255,0.1)' }}
            />
            {/* Floating Badge */}
            <div className="position-absolute bg-white p-3 rounded-4 shadow-lg z-3 d-flex align-items-center gap-3 animate-bounce" style={{ bottom: '10%', left: '0' }}>
              <div className="bg-success bg-opacity-10 p-2 rounded-3">
                <FaCheckCircle size={24} className="text-success" />
              </div>
              <div>
                <div className="fw-bold text-dark small">Verified Doctor</div>
                <div className="text-muted" style={{ fontSize: '0.7rem' }}>MBBS, MD Certified</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Divider */}
      <div className="position-absolute bottom-0 start-0 end-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
