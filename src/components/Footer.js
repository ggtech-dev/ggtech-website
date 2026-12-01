import React from 'react';
import { Link } from 'react-router-dom';
import servicesData from '../data/servicesData';
import siteConfig from '../data/siteConfig';
import './Footer.css';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="brand-mark">GG</span>
            <span>GGTech</span>
          </div>
          <p>
            Software development, website design and business setup solutions
            that help companies launch, build and grow with confidence. We also
            offer career guidance for students and parents.
          </p>
        </div>

        <div>
          <h4>Services</h4>
          <ul>
            {servicesData.map((s) => (
              <li key={s.id}>
                <Link to={`/service/${s.id}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Company</h4>
          <ul>
            <li><Link to="/career-guidance">Career Guidance</Link></li>
            <li><Link to="/our-work">Our Work</Link></li>
            <li><Link to="/#about">About Us</Link></li>
            <li><Link to="/#process">How We Work</Link></li>
            <li><Link to="/#contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4>Get in Touch</h4>
          <ul className="footer-contact">
            <li><a href={siteConfig.phoneHref}>{siteConfig.phone}</a></li>
            <li><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
            <li>{siteConfig.office}</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <Link to="/privacy-policy">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
