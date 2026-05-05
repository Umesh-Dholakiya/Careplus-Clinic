import React from 'react';
import { FaUserMd, FaCheckCircle, FaHospital, FaMedkit, FaUserNurse, FaClock } from 'react-icons/fa';

const WhyChooseUs = () => {
  const features = [
    { icon: <FaUserMd size={24} />, title: '25+ Years Experience', desc: 'Expert medical expertise' },
    { icon: <FaCheckCircle size={24} />, title: '15,000+ Patients', desc: 'Satisfied families' },
    { icon: <FaHospital size={24} />, title: 'Modern Equipment', desc: 'Latest diagnostic tools' },
    { icon: <FaMedkit size={24} />, title: 'Affordable Care', desc: 'Quality at reasonable prices' },
    { icon: <FaUserNurse size={24} />, title: 'Friendly Staff', desc: 'Compassionate team' },
    { icon: <FaClock size={24} />, title: 'Timely Service', desc: 'Minimal waiting time' }
  ];

  return (
    <section id="about" className="py-5" style={{ background: 'var(--bg-light)' }}>
      <div className="container py-lg-5">
        <div className="row align-items-center g-5">
          {/* Left Image */}
          <div className="col-lg-5 reveal position-relative me-4">
            <div className="position-absolute border border-primary border-3 rounded-4" style={{ inset: '-15px', zIndex: 0 }} />
            <img
              src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&h=700&fit=crop"
              alt="Modern Clinic"
              className="img-fluid rounded-4 shadow-lg position-relative z-1"
            />
            {/* Experience Badge */}
            <div className="position-absolute bottom-0 end-0 bg-white p-4 rounded-4 shadow-lg z-2 translate-middle-y me-n4">
              <div className="display-5 fw-bold text-primary mb-0">25+</div>
              <div className="small fw-bold text-muted text-uppercase">Years of Excellence</div>
            </div>
          </div>

          {/* Right Content */}
          <div className="col-lg-6">
            <div className="reveal mb-5">
              <span className="section-subtitle text-secondary">Why Choose Us</span>
              <h2 className="section-title h1">Why Patients Trust<br />CarePlus Clinic</h2>
              <p className="text-muted lead">
                We combine medical expertise with compassionate care to deliver 
                the best healthcare experience for every patient.
              </p>
            </div>

            <div className="row g-3">
              {features.map((feature, i) => (
                <div key={i} className="col-md-6 reveal">
                  <div className="d-flex align-items-center gap-3 p-3 bg-white rounded-3 shadow-sm border h-100 card-custom">
                    <div className="bg-primary bg-opacity-10 text-primary p-2 rounded-3">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="h6 fw-bold mb-1">{feature.title}</h4>
                      <p className="small text-muted mb-0">{feature.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
