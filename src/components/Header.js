import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from './Icon';
import './Header.css';

const navLinks = [
  { label: 'Services', to: '/#services' },
  { label: 'Career Guidance', to: '/career-guidance' },
  { label: 'Our Work', to: '/our-work' },
  { label: 'About', to: '/#about' },
  { label: 'Contact', to: '/#contact' },
];

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu whenever the route or hash changes.
  useEffect(() => {
    setOpen(false);
  }, [location]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="GGTech home">
          <span className="brand-mark">GG</span>
          <span className="brand-text">
            GGTech
            <small>Software Solutions</small>
          </span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? 'close' : 'menu'} />
        </button>

        <nav className={open ? 'site-nav is-open' : 'site-nav'}>
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={location.pathname === link.to ? 'nav-link is-active' : 'nav-link'}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/#contact" className="btn btn-primary btn-sm">
            Get in Touch
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
