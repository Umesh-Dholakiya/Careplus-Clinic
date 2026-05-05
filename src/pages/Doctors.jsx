import React from 'react';
import DoctorProfile from '../components/home/DoctorProfile';
import { FaUserMd, FaStar, FaPhoneAlt } from 'react-icons/fa';

const Doctors = () => {
  const doctors = [
    {
      name: "Dr. Rajesh Mehta",
      role: "Senior Consultant Physician",
      exp: "25+ Years",
      img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop"
    },
    {
      name: "Dr. Sneha Sharma",
      role: "Diabetes Specialist",
      exp: "15+ Years",
      img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop"
    },
    {
      name: "Dr. Amit Varma",
      role: "General Physician",
      exp: "10+ Years",
      img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop"
    }
  ];

  return (
    <div className="pt-5">
      <section className="py-5 bg-primary text-white text-center mt-5">
        <div className="container py-4">
          <h1 className="display-4 fw-bold">Our Experts</h1>
          <p className="lead">Highly qualified doctors dedicated to your health</p>
        </div>
      </section>

      <section className="py-5 bg-light">
        <div className="container">
          <div className="row g-4">
            {doctors.map((doc, i) => (
              <div key={i} className="col-lg-4 col-md-6">
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden card-custom">
                  <img src={doc.img} alt={doc.name} className="card-img-top" />
                  <div className="card-body p-4 text-center">
                    <h4 className="fw-bold mb-1">{doc.name}</h4>
                    <p className="text-primary fw-medium mb-3">{doc.role}</p>
                    <div className="d-flex justify-content-center gap-2 mb-4">
                      <span className="badge bg-success bg-opacity-10 text-success rounded-pill px-3 py-2">{doc.exp} Exp.</span>
                      <span className="badge bg-warning bg-opacity-10 text-warning rounded-pill px-3 py-2"><FaStar className="me-1" /> 4.9</span>
                    </div>
                    <button className="btn btn-outline-primary w-100 rounded-pill fw-bold">
                      <FaPhoneAlt className="me-2" /> Book Call
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DoctorProfile />
    </div>
  );
};

export default Doctors;
