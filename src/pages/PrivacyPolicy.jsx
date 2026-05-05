import React from 'react';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
  return (
    <div className="pt-5">
      <section className="py-5 bg-primary text-white text-center mt-5">
        <div className="container py-4">
          <h1 className="display-4 fw-bold">Privacy Policy</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link to="/" className="text-white-50">Home</Link></li>
              <li className="breadcrumb-item active text-white" aria-current="page">Privacy Policy</li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="py-5">
        <div className="container reveal active">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="card-custom p-4 p-md-5">
                <h2 className="mb-4">1. Introduction</h2>
                <p className="text-muted">
                  At CarePlus Clinic, we are committed to protecting your privacy and ensuring the security of your personal and medical information. This Privacy Policy outlines how we collect, use, and protect your data when you use our services.
                </p>

                <h2 className="h4 mt-5 mb-3">2. Information We Collect</h2>
                <p className="text-muted">
                  We collect information that you provide directly to us, including:
                </p>
                <ul className="text-muted mb-4">
                  <li>Personal details (name, date of birth, contact information)</li>
                  <li>Medical history and health information</li>
                  <li>Insurance and payment details</li>
                  <li>Communication preferences</li>
                </ul>

                <h2 className="h4 mt-4 mb-3">3. How We Use Your Information</h2>
                <p className="text-muted">
                  Your information is used solely for the purpose of providing you with the best possible healthcare services, including:
                </p>
                <ul className="text-muted mb-4">
                  <li>Scheduling and managing appointments</li>
                  <li>Providing medical treatment and care</li>
                  <li>Processing payments and insurance claims</li>
                  <li>Communicating important health updates</li>
                </ul>

                <h2 className="h4 mt-4 mb-3">4. Data Security</h2>
                <p className="text-muted">
                  We implement robust security measures to protect your personal and medical information from unauthorized access, alteration, or disclosure. All digital records are encrypted and stored securely in compliance with healthcare data regulations.
                </p>

                <h2 className="h4 mt-4 mb-3">5. Contact Us</h2>
                <p className="text-muted mb-0">
                  If you have any questions about our Privacy Policy or how your data is handled, please contact us at privacy@careplusclinic.com or call us at +91 98765 43210.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
