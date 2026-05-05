import React from 'react';
import { Accordion } from 'react-bootstrap';

const FAQSection = () => {
  const faqs = [
    {
      q: "What are the clinic timings?",
      a: "The clinic is open from 10:00 AM to 2:00 PM and 5:00 PM to 9:00 PM, Monday to Saturday. Sunday is by prior appointment only."
    },
    {
      q: "Do you provide emergency services?",
      a: "Yes, we provide emergency consultation and immediate medical attention during clinic hours. For after-hours, please call our emergency number."
    },
    {
      q: "How can I book an appointment?",
      a: "You can book an appointment by calling us at +91 98765 43210 or by using the appointment form on our website."
    },
    {
      q: "Is pathology testing available at the clinic?",
      a: "Yes, we have tie-ups with leading labs for blood tests and other diagnostic services with home collection facilities."
    }
  ];

  return (
    <section className="py-5" style={{ background: 'var(--bg-light)' }}>
      <div className="container py-lg-5">
        <div className="row g-5 align-items-center">
          <div className="col-lg-5 reveal">
            <span className="section-subtitle">Common Questions</span>
            <h2 className="section-title h1 mb-4">Frequently Asked Questions</h2>
            <p className="text-muted lead mb-4">
              Get quick answers to common queries about our clinic, 
              appointments, and healthcare services.
            </p>
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71f1536783?w=500&h=400&fit=crop" 
              alt="Healthcare FAQ" 
              className="img-fluid rounded-4 shadow-sm d-none d-lg-block"
            />
          </div>

          <div className="col-lg-7 reveal">
            <Accordion defaultActiveKey="0" className="custom-accordion">
              {faqs.map((faq, i) => (
                <Accordion.Item eventKey={i.toString()} key={i} className="mb-3 border-0 shadow-sm rounded-3 overflow-hidden">
                  <Accordion.Header className="fw-bold">{faq.q}</Accordion.Header>
                  <Accordion.Body className="text-muted">
                    {faq.a}
                  </Accordion.Body>
                </Accordion.Item>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
