import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaHeartbeat, FaPhoneAlt, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Doctors', path: '/doctors' },
    { label: 'Contact', path: '/contact' }
  ];

  const isHome = location.pathname === '/';

  return (
    <>
      <nav className={`navbar navbar-expand-lg fixed-top transition-all ${scrolled || !isHome ? 'glass-nav shadow-sm py-2' : 'py-3 navbar-dark'}`}>
        <div className="container">
          <Link to="/" className="navbar-brand d-flex align-items-center gap-2">
            <div className="bg-primary rounded-3 d-flex align-items-center justify-content-center" style={{ width: 40, height: 40 }}>
              <FaHeartbeat size={20} color="white" />
            </div>
            <div>
              <h1 className={`h5 fw-bold mb-0 ${scrolled || !isHome ? 'text-dark' : 'text-white'}`}>CAREPLUS</h1>
              <p className={`small mb-0 opacity-75 ${scrolled || !isHome ? 'text-muted' : 'text-white'}`} style={{ fontSize: '0.6rem', letterSpacing: 1 }}>CLINIC</p>
            </div>
          </Link>

          <div className="collapse navbar-collapse justify-content-center">
            <ul className="navbar-nav gap-2">
              {navLinks.map(link => (
                <li className="nav-item" key={link.path}>
                  <Link
                    className={`nav-link fw-medium ${location.pathname === link.path ? 'active text-primary' : (scrolled || !isHome ? 'text-dark' : 'text-white')}`}
                    to={link.path}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="d-none d-lg-flex align-items-center gap-3">
            <a href="tel:+919876543210" className={`btn rounded-pill px-3 py-2 fw-bold small ${scrolled || !isHome ? 'btn-outline-primary' : 'btn-outline-light'}`}>
              <FaPhoneAlt className="me-2" size={12} /> Call Now
            </a>
            <Link to="/contact" className="btn btn-primary rounded-pill px-4 py-2 fw-bold shadow-sm">
              Book Appointment
            </Link>
          </div>

          <button className="navbar-toggler border-0" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <FaTimes size={24} color={scrolled || !isHome ? 'black' : 'white'} /> : <FaBars size={24} color={scrolled || !isHome ? 'black' : 'white'} />}
          </button>
        </div>
      </nav>

      <div className={`offcanvas offcanvas-end ${mobileOpen ? 'show' : ''}`} style={{ visibility: mobileOpen ? 'visible' : 'hidden' }}>
        <div className="offcanvas-header border-bottom">
          <h5 className="offcanvas-title fw-bold">CAREPLUS</h5>
          <button type="button" className="btn-close" onClick={() => setMobileOpen(false)}></button>
        </div>
        <div className="offcanvas-body">
          <ul className="navbar-nav gap-3">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.path}>
                <Link className={`nav-link fs-5 fw-semibold ${location.pathname === link.path ? 'text-primary' : ''}`} to={link.path}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 d-grid gap-3">
            <a href="tel:+919876543210" className="btn btn-light-primary rounded-3 py-3 fw-bold text-primary">
              <FaPhoneAlt className="me-2" /> +91 98765 43210
            </a>
            <Link to="/contact" className="btn btn-primary rounded-3 py-3 fw-bold shadow">
              Book Appointment
            </Link>
          </div>
        </div>
      </div>
      {mobileOpen && <div className="offcanvas-backdrop fade show" onClick={() => setMobileOpen(false)}></div>}
    </>
  );
};

export default Navbar;
