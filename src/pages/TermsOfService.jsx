import React from 'react';
import { Link } from 'react-router-dom';

const TermsOfService = () => {
  return (
    <div className="pt-5">
      <section className="py-5 bg-primary text-white text-center mt-5">
        <div className="container py-4">
          <h1 className="display-4 fw-bold">Terms of Service</h1>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center mb-0">
              <li className="breadcrumb-item"><Link to="/" className="text-white-50">Home</Link></li>
              <li className="breadcrumb-item active text-white" aria-current="page">Terms of Service</li>
            </ol>
          </nav>
        </div>
      </section>

      <section className="py-5">
        <div className="container reveal active">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="card-custom p-4 p-md-5">
                <h2 className="mb-4">1. Acceptance of Terms</h2>
                <p className="text-muted">
                  By accessing and using the CarePlus Clinic website and services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
                </p>

                <h2 className="h4 mt-5 mb-3">2. Medical Disclaimer</h2>
                <p className="text-muted">
                  The content provided on our website is for informational purposes only and is not intended to be a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
                </p>

                <h2 className="h4 mt-4 mb-3">3. Appointments and Cancellations</h2>
                <p className="text-muted">
                  When booking an appointment, you agree to provide accurate and complete information. We request at least 24 hours' notice for any cancellations or rescheduling to allow us to offer the time slot to other patients in need.
                </p>

                <h2 className="h4 mt-4 mb-3">4. User Conduct</h2>
                <p className="text-muted">
                  You agree to use our website and services only for lawful purposes. You must not use our website in any way that causes, or may cause, damage to the website or impairment of the availability or accessibility of the website.
                </p>

                <h2 className="h4 mt-4 mb-3">5. Modifications to Terms</h2>
                <p className="text-muted mb-0">
                  CarePlus Clinic reserves the right to revise these Terms of Service at any time without notice. By using this website, you are agreeing to be bound by the then-current version of these Terms of Service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsOfService;
