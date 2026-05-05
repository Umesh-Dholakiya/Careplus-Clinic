import React from 'react';
import { FaCheckCircle, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

const DoctorProfile = () => {
  const specializations = [
    'General Medicine',
    'Diabetes Care',
    'Hypertension',
    'Family Health',
    'Preventive Care',
    'Chronic Disease'
  ];

  return (
    <section id="doctor" className="py-5 bg-white">
      <div className="container py-lg-5">
        <div className="text-center mb-5 reveal">
          <span className="section-subtitle">Our Doctor</span>
          <h2 className="section-title h1">Meet Our Expert Physician</h2>
          <div className="section-divider" />
        </div>

        <div className="row align-items-center g-5">
          {/* Doctor Image */}
          <div className="col-lg-5 reveal position-relative">
            <div className="position-absolute bg-primary bg-opacity-10 rounded-4" style={{ inset: '20px', zIndex: 0 }} />
            <img
              src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=500&h=650&fit=crop&crop=face"
              alt="Dr. Rajesh Mehta"
              className="img-fluid rounded-4 shadow-lg position-relative z-1"
            />
            <div className="position-absolute bottom-0 start-50 translate-middle-x bg-white px-4 py-2 mb-2 rounded-pill shadow-lg z-2 mb-n3 d-flex align-items-center gap-2 border">
              <div className="bg-success rounded-circle" style={{ width: 10, height: 10 }} />
              <span className="fw-bold small text-dark">Available for Consultation</span>
            </div>
          </div>

          {/* Doctor Info */}
          <div className="col-lg-7 reveal">
            <div className="ps-lg-4">
              <h3 className="display-5 fw-bold text-dark mb-2">Dr. Rajesh Mehta</h3>
              <p className="text-primary fw-bold fs-5 mb-4">MBBS, MD - Senior Consultant Physician</p>
              
              <p className="text-muted mb-4 lead">
                With over 25 years of experience, Dr. Rajesh Mehta is a renowned physician 
                specializing in internal medicine and family healthcare. He is committed 
                to providing personalized care with a holistic approach.
              </p>

              <div className="row g-3 mb-5">
                {specializations.map((spec, i) => (
                  <div key={i} className="col-md-6">
                    <div className="d-flex align-items-center gap-2">
                      <FaCheckCircle className="text-success" />
                      <span className="fw-medium text-dark">{spec}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="d-flex flex-wrap gap-4 pt-3 border-top">
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-primary bg-opacity-10 p-3 rounded-circle text-primary">
                    <FaPhoneAlt size={20} />
                  </div>
                  <div>
                    <div className="small text-muted">Emergency Call</div>
                    <div className="fw-bold text-dark">+91 98765 43210</div>
                  </div>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-success bg-opacity-10 p-3 rounded-circle text-success">
                    <FaEnvelope size={20} />
                  </div>
                  <div>
                    <div className="small text-muted">Email Us</div>
                    <div className="fw-bold text-dark">careplus@gmail.com</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoctorProfile;
