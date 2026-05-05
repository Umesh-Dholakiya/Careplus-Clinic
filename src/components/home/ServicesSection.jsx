import React from 'react';
import { FaStethoscope, FaSyringe, FaHeartbeat, FaFlask, FaMedkit, FaShieldAlt, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const ServicesSection = ({ limit }) => {
  const allServices = [
    {
      icon: <FaStethoscope size={32} />,
      title: 'General Checkup',
      description: 'Comprehensive health examinations including vital signs, physical assessment, and preventive health screenings.',
      color: '#1a6fc4',
      bgColor: '#e8f4fd'
    },
    {
      icon: <FaSyringe size={32} />,
      title: 'Diabetes Management',
      description: 'Specialized care for diabetes patients including blood sugar monitoring, diet planning, and medication.',
      color: '#e74c3c',
      bgColor: '#fde8e8'
    },
    {
      icon: <FaHeartbeat size={32} />,
      title: 'Blood Pressure',
      description: 'Expert hypertension management with regular monitoring, lifestyle counseling, and treatment plans.',
      color: '#9b59b6',
      bgColor: '#f3e8fd'
    },
    {
      icon: <FaFlask size={32} />,
      title: 'Infection Treatment',
      description: 'Prompt diagnosis and treatment of fevers, viral infections, and other acute illnesses.',
      color: '#f39c12',
      bgColor: '#fef3e8'
    },
    {
      icon: <FaMedkit size={32} />,
      title: 'Health Packages',
      description: 'Affordable comprehensive health packages including blood tests, ECG, X-ray, and full body checkups.',
      color: '#2ecc71',
      bgColor: '#e8f8f0'
    },
    {
      icon: <FaShieldAlt size={32} />,
      title: 'Preventive Care',
      description: 'Proactive healthcare strategies including vaccinations, health education, and regular wellness checkups.',
      color: '#1abc9c',
      bgColor: '#e8fdf8'
    }
  ];

  const services = limit ? allServices.slice(0, limit) : allServices;

  return (
    <section id="services" className="py-5 bg-white">
      <div className="container py-lg-5">
        <div className="text-center mb-5 reveal">
          <span className="section-subtitle text-primary">Our Services</span>
          <h2 className="section-title h1">Comprehensive Medical<br />Services We Offer</h2>
          <div className="section-divider" />
        </div>

        <div className="row g-4">
          {services.map((service, i) => (
            <div key={i} className="col-md-6 col-lg-4 reveal">
              <div className="card h-100 border-0 shadow-sm p-4 card-custom">
                <div className="p-3 rounded-4 d-inline-flex align-items-center justify-content-center mb-4" style={{ background: service.bgColor, color: service.color, width: 70, height: 70 }}>
                  {service.icon}
                </div>
                <h3 className="h5 fw-bold mb-3">{service.title}</h3>
                <p className="text-muted small mb-0">{service.description}</p>
                <div className="mt-4">
                  <Link to="/services" className="btn btn-link p-0 text-decoration-none fw-bold small text-primary d-flex align-items-center gap-2">
                    Learn More <FaArrowRight size={12} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
