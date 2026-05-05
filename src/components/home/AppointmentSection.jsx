import React, { useState } from 'react';
import { FaCalendarAlt, FaUser, FaPhoneAlt, FaEnvelope, FaChevronDown, FaStethoscope } from 'react-icons/fa';

const AppointmentSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    service: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Appointment Request Sent! We will contact you soon.');
    setFormData({ name: '', phone: '', email: '', date: '', service: '', message: '' });
  };

  return (
    <section id="appointment" className="py-5" style={{ background: 'var(--bg-light)' }}>
      <div className="container py-lg-5">
        <div className="row g-5">
          <div className="col-lg-6 reveal">
            <span className="section-subtitle">Book Now</span>
            <h2 className="section-title h1 mb-4">Make An Appointment<br />To Visit Our Clinic</h2>
            <p className="text-muted lead mb-5">
              Take the first step towards better health. Schedule your consultation 
              with Dr. Rajesh Mehta today. We offer flexible timings and emergency appointments.
            </p>

            <div className="d-grid gap-4">
              <div className="d-flex align-items-center gap-4 p-4 bg-white rounded-4 shadow-sm border border-white">
                <div className="bg-primary text-white p-3 rounded-circle">
                  <FaPhoneAlt size={24} />
                </div>
                <div>
                  <h4 className="h6 fw-bold mb-1 text-muted">Call For Inquiry</h4>
                  <p className="h5 fw-bold mb-0 text-dark">+91 98765 43210</p>
                </div>
              </div>

              <div className="d-flex align-items-center gap-4 p-4 bg-white rounded-4 shadow-sm border border-white">
                <div className="bg-success text-white p-3 rounded-circle">
                  <FaEnvelope size={24} />
                </div>
                <div>
                  <h4 className="h6 fw-bold mb-1 text-muted">Send Us Email</h4>
                  <p className="h5 fw-bold mb-0 text-dark">careplus@clinic.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6 reveal">
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
              <div className="bg-primary p-4 text-center">
                <h3 className="text-white fw-bold mb-0">Request Appointment</h3>
              </div>
              <div className="card-body p-4 p-lg-5">
                <form onSubmit={handleSubmit} className="row g-3">
                  <div className="col-md-6">
                    <div className="form-floating mb-3">
                      <input 
                        type="text" 
                        className="form-control rounded-3" 
                        id="name" 
                        placeholder="John Doe" 
                        required 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                      <label htmlFor="name"><FaUser className="me-2 text-primary" /> Your Name</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating mb-3">
                      <input 
                        type="tel" 
                        className="form-control rounded-3" 
                        id="phone" 
                        placeholder="+91 00000 00000" 
                        required 
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      />
                      <label htmlFor="phone"><FaPhoneAlt className="me-2 text-primary" /> Phone Number</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating mb-3">
                      <input 
                        type="email" 
                        className="form-control rounded-3" 
                        id="email" 
                        placeholder="name@example.com" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                      <label htmlFor="email"><FaEnvelope className="me-2 text-primary" /> Email Address</label>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-floating mb-3">
                      <input 
                        type="date" 
                        className="form-control rounded-3" 
                        id="date" 
                        required 
                        value={formData.date}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                      />
                      <label htmlFor="date"><FaCalendarAlt className="me-2 text-primary" /> Preferred Date</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating mb-3">
                      <select 
                        className="form-select rounded-3" 
                        id="service" 
                        required
                        value={formData.service}
                        onChange={(e) => setFormData({...formData, service: e.target.value})}
                      >
                        <option value="">Select Service</option>
                        <option value="general">General Checkup</option>
                        <option value="diabetes">Diabetes Management</option>
                        <option value="bp">Blood Pressure</option>
                        <option value="fever">Fever Treatment</option>
                      </select>
                      <label htmlFor="service"><FaStethoscope className="me-2 text-primary" /> Select Service</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-floating mb-4">
                      <textarea 
                        className="form-control rounded-3" 
                        placeholder="Message" 
                        id="message" 
                        style={{ height: 100 }}
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                      ></textarea>
                      <label htmlFor="message">Any Special Request?</label>
                    </div>
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn btn-primary w-100 py-3 rounded-3 fw-bold shadow">
                      Confirm Appointment
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentSection;
