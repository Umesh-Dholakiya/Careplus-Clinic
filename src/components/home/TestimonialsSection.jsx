import React from 'react';
import { FaQuoteLeft, FaStar, FaUserAlt } from 'react-icons/fa';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Amit Shah',
      text: 'Dr. Mehta is very polite and listens carefully. Highly recommended. The clinic environment is very clean and professional.',
      role: 'Happy Patient',
      rating: 5
    },
    {
      name: 'Priya Patel',
      text: 'Best clinic for diabetes management. I have seen great improvement in my health under Dr. Rajesh Mehtas guidance.',
      role: 'Regular Patient',
      rating: 5
    },
    {
      name: 'Rajesh Kumar',
      text: 'Very satisfied with the treatment. The staff is friendly and the fees are reasonable. Minimum waiting time always.',
      role: 'Patient',
      rating: 4
    }
  ];

  return (
    <section className="py-5 bg-white">
      <div className="container py-lg-5">
        <div className="text-center mb-5 reveal">
          <span className="section-subtitle text-primary">Testimonials</span>
          <h2 className="section-title h1">What Our Patients Say</h2>
          <div className="section-divider" />
        </div>

        <div className="row g-4">
          {testimonials.map((t, i) => (
            <div key={i} className="col-lg-4 reveal">
              <div className="card-custom h-100 p-5 position-relative border-0 shadow-sm">
                <FaQuoteLeft className="position-absolute text-primary opacity-10" size={80} style={{ top: 20, right: 20 }} />
                
                <div className="mb-4 text-warning">
                  {[...Array(t.rating)].map((_, i) => <FaStar key={i} size={14} className="me-1" />)}
                </div>

                <p className="text-muted mb-4 lead" style={{ fontStyle: 'italic' }}>"{t.text}"</p>
                
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-primary bg-opacity-10 p-3 rounded-circle text-primary">
                    <FaUserAlt size={20} />
                  </div>
                  <div>
                    <h5 className="fw-bold mb-0 text-dark">{t.name}</h5>
                    <p className="small text-muted mb-0">{t.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
