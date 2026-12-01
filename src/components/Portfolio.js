import React from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Icon from './Icon';
import PortfolioCard from './PortfolioCard';
import portfolioData from '../data/portfolioData';
import siteConfig from '../data/siteConfig';
import usePageMeta from '../usePageMeta';
import './Portfolio.css';

function Portfolio() {
  usePageMeta('Our Work: Websites We Have Delivered', 'Websites designed and developed by GGTech Software Solutions for our clients.');
  return (
    <>
      <Header />

      <section className="pf-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span aria-current="page">Our Work</span>
          </nav>
          <div className="pf-hero-inner">
            <div>
              <span className="hero-badge">Our Work</span>
              <h1>Websites we've delivered</h1>
              <p>
                A selection of websites we have designed and built for our
                clients. Click any project to visit the live site.
              </p>
            </div>
            <div className="pf-count">
              <strong>{portfolioData.length}</strong>
              <span>Websites<br />Delivered</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="pf-grid">
            {portfolioData.map((p) => (
              <PortfolioCard key={p.id} project={p} />
            ))}
          </div>

          <div className="pf-cta">
            <h3>Want a website like these?</h3>
            <p>Tell us about your business and we'll get back to you.</p>
            <div className="hero-actions">
              <a href={`mailto:${siteConfig.email}`} className="btn btn-primary">
                <Icon name="mail" size={18} /> Email Us
              </a>
              <a href={siteConfig.phoneHref} className="btn btn-outline-dark">
                <Icon name="phone" size={18} /> {siteConfig.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Portfolio;
