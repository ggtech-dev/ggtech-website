import React from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Icon from './Icon';
import usePageMeta from '../usePageMeta';
import './NotFound.css';

const quickLinks = [
  { to: '/career-guidance', label: 'Career Guidance', icon: 'grad' },
  { to: '/#services', label: 'Our Services', icon: 'layers' },
  { to: '/our-work', label: 'Our Work', icon: 'globe' },
  { to: '/#contact', label: 'Contact Us', icon: 'phone' },
];

function NotFound({ message }) {
  usePageMeta('Page Not Found');

  return (
    <>
      <Header />
      <main className="nf">
        <div className="container nf-inner">
          <span className="nf-code">404</span>
          <h1>Page not found</h1>
          <p>
            {message ||
              "Sorry, the page you're looking for doesn't exist or may have moved."}
          </p>
          <div className="hero-actions nf-actions">
            <Link to="/" className="btn btn-primary">
              Go to Homepage <Icon name="arrow" size={18} />
            </Link>
            <Link to="/#contact" className="btn btn-outline-dark">
              Contact Us
            </Link>
          </div>

          <div className="nf-links">
            {quickLinks.map((l) => (
              <Link key={l.to} to={l.to} className="nf-link">
                <Icon name={l.icon} size={20} />
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default NotFound;
