import React from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Icon from './Icon';
import PortfolioCard from './PortfolioCard';
import servicesData from '../data/servicesData';
import portfolioData from '../data/portfolioData';
import { audiences } from '../data/careerData';
import siteConfig from '../data/siteConfig';
import './Home.css';
import './CareerGuidance.css';
import usePageMeta from '../usePageMeta';

const highlights = [
  {
    icon: 'layers',
    colors: ['#4f46e5', '#818cf8', '#ecebfd'],
    title: 'End-to-End Delivery',
    text: 'From idea and design to development, launch and support, under one roof.',
  },
  {
    icon: 'target',
    colors: ['#ea580c', '#fb923c', '#fff0e6'],
    title: 'Business-First Approach',
    text: 'We pair technology with business consultancy, so every solution serves a clear goal.',
  },
  {
    icon: 'shield',
    colors: ['#059669', '#34d399', '#e6f7f1'],
    title: 'Secure & Scalable',
    text: 'Modern, maintainable technology that grows with your business.',
  },
  {
    icon: 'headset',
    colors: ['#db2777', '#f472b6', '#fde8f2'],
    title: 'Ongoing Support',
    text: 'Updates, fixes and improvements long after go-live.',
  },
];

const processSteps = [
  {
    title: 'Discover',
    text: 'We learn your business, goals and requirements in detail.',
  },
  {
    title: 'Plan & Design',
    text: 'We define the solution architecture and design the user experience.',
  },
  {
    title: 'Build & Test',
    text: 'We develop in clear milestones, with thorough quality assurance.',
  },
  {
    title: 'Launch & Support',
    text: 'We deploy, monitor and keep improving after launch.',
  },
];

function Home() {
  usePageMeta(null, 'GGTech Software Solutions, Karimnagar, Telangana: website design, custom software and mobile app development for businesses, plus career guidance for students and parents.');

  return (
    <div className="home">
      <Header />

      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="hero-badge">
              <Icon name="pin" size={14} /> {siteConfig.office}
            </span>
            <h1>
              Software &amp; Website <span>Development Company</span>
            </h1>
            <p>
              We design and build websites, custom software and mobile apps that
              help businesses grow. We also offer career guidance for students
              and parents.
            </p>

            {/* Two clear paths: businesses first (main service), then career guidance */}
            <div className="hero-paths">
              <Link to="/#services" className="hero-path hero-path-primary">
                <span className="hero-path-icon"><Icon name="custom-software" size={22} /></span>
                <span className="hero-path-text">
                  <small>For Businesses</small>
                  <strong>Websites &amp; Software</strong>
                  <em>Websites, software &amp; mobile apps</em>
                </span>
                <span className="hero-path-cta">
                  Explore Services <Icon name="arrow" size={16} />
                </span>
              </Link>
              <Link to="/career-guidance" className="hero-path">
                <span className="hero-path-icon"><Icon name="grad" size={22} /></span>
                <span className="hero-path-text">
                  <small>For Students &amp; Parents</small>
                  <strong>Career Guidance</strong>
                  <em>Class 1 to Graduates</em>
                </span>
                <span className="hero-path-cta">
                  Learn More <Icon name="arrow" size={16} />
                </span>
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?auto=format&fit=crop&crop=focalpoint&fp-x=0.62&fp-y=0.55&w=1000&h=1100&q=85"
              srcSet="https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?auto=format&fit=crop&crop=focalpoint&fp-x=0.62&fp-y=0.55&w=700&h=770&q=85 700w,
                      https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?auto=format&fit=crop&crop=focalpoint&fp-x=0.62&fp-y=0.55&w=1000&h=1100&q=85 1000w,
                      https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?auto=format&fit=crop&crop=focalpoint&fp-x=0.62&fp-y=0.55&w=1400&h=1540&q=85 1400w"
              sizes="(max-width: 900px) 100vw, 480px"
              alt="Professionals discussing a project in a modern office"
            />
            <div className="hero-chip hero-chip-top">
              <span className="hero-chip-icon green"><Icon name="check" size={16} /></span>
              Websites, software &amp; mobile apps
            </div>
            <div className="hero-chip hero-chip-bottom">
              <span className="hero-chip-icon blue"><Icon name="headset" size={16} /></span>
              Support after launch
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section services-section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Our Services</span>
            <h2>Solutions built around your business</h2>
            <p>
              From websites and mobile apps to complete business management
              systems, we deliver technology that works the way you do.
            </p>
          </div>

          <div className="services-grid">
            {servicesData.map((service) => (
              <Link
                to={`/service/${service.id}`}
                key={service.id}
                className="service-card"
                style={{ '--c1': service.colors[0], '--c2': service.colors[1] }}
              >
                <span className="icon-tile icon-tile-color">
                  <Icon name={service.id} />
                </span>
                <h3>{service.title}</h3>
                <p>{service.shortDesc}</p>
                <span className="service-link">
                  Learn more <Icon name="arrow" size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Our Work */}
      <section id="work" className="section work-section">
        <div className="container">
          <div className="work-head">
            <div>
              <span className="eyebrow">Our Work</span>
              <h2>Websites we've delivered</h2>
              <p>Real projects, live on the web. Click any project to visit it.</p>
            </div>
            <div className="work-count">
              <strong>{portfolioData.length}</strong>
              <span>Websites<br />Delivered</span>
            </div>
          </div>

          <div className="pf-grid">
            {portfolioData.slice(0, 3).map((p) => (
              <PortfolioCard key={p.id} project={p} />
            ))}
          </div>

          <div className="work-more">
            <Link to="/our-work" className="btn btn-outline-light">
              View All Projects <Icon name="arrow" size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-media">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&h=900&q=90"
                srcSet="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&h=600&q=90 800w,
                        https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&h=900&q=90 1200w,
                        https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1800&h=1350&q=90 1800w"
                sizes="(max-width: 900px) 100vw, 560px"
                alt="GGTech team celebrating a successful project"
                loading="lazy"
              />
              <div className="about-badge">
                <span className="about-badge-icon"><Icon name="pin" size={20} /></span>
                <div>
                  <small>Head Office</small>
                  {siteConfig.office}
                </div>
              </div>
            </div>

            <div className="about-copy">
              <span className="eyebrow">About GGTech</span>
              <h2>Technology and business expertise, under one roof</h2>
              <p>
                GGTech is a software services and website development company that
                also specializes in complete business setup solutions across India.
              </p>
              <p>
                We combine technology expertise with business consultancy to help
                companies launch, build and grow with confidence, and we guide
                students and parents toward the right careers.
              </p>
              <Link to="/#contact" className="btn btn-primary">
                Work With Us <Icon name="arrow" size={18} />
              </Link>
            </div>
          </div>

          <div className="highlight-grid">
            {highlights.map((h) => (
              <div className="highlight-card color-card" key={h.title} style={{ '--c1': h.colors[0], '--c2': h.colors[1], '--c3': h.colors[2] }}>
                <span className="icon-tile icon-tile-color">
                  <Icon name={h.icon} />
                </span>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Guidance */}
      <section id="career" className="section career-home">
        <div className="container">
          <div className="career-home-head">
            <div>
              <span className="eyebrow">Career Guidance</span>
              <h2>The right career starts with the right guidance</h2>
              <p>
                From Class 1 to graduation, we help students discover their
                strengths and choose the right path, and we help parents
                support every important decision.
              </p>
            </div>
            <div className="hero-actions">
              <Link to="/career-guidance#book" className="btn btn-primary">
                <Icon name="calendar" size={18} /> Book a Session
              </Link>
              <Link to="/career-guidance" className="btn btn-outline-dark">
                Learn More
              </Link>
            </div>
          </div>

          <div className="audience-grid">
            {audiences.map((a) => (
              <div className="audience-card color-card" key={a.id} style={{ '--c1': a.colors[0], '--c2': a.colors[1], '--c3': a.colors[2] }}>
                <span className="icon-tile icon-tile-color"><Icon name={a.icon} /></span>
                <span className="audience-tag">{a.tag}</span>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">How We Work</span>
            <h2>A clear, proven process</h2>
            <p>Transparent steps from the first conversation to long-term support.</p>
          </div>

          <ol className="process-grid">
            {processSteps.map((step, i) => (
              <li className="process-step" key={step.title}>
                <span className="process-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section contact">
        <div className="container contact-grid">
          <div className="contact-copy">
            <span className="eyebrow">Contact Us</span>
            <h2>Let's build something great together</h2>
            <p>
              Tell us about your project or business idea. Our team will get
              back to you to discuss how we can help.
            </p>
            <div className="hero-actions">
              <a
                href={siteConfig.whatsappChatHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <Icon name="whatsapp" size={18} /> WhatsApp Us
              </a>
              <a href={`mailto:${siteConfig.email}`} className="btn btn-light">
                <Icon name="mail" size={18} /> Email Us
              </a>
              <a href={siteConfig.phoneHref} className="btn btn-outline-light">
                <Icon name="phone" size={18} /> Call Us
              </a>
            </div>
          </div>

          <div className="contact-cards">
            <a href={siteConfig.phoneHref} className="contact-card">
              <span className="contact-icon"><Icon name="phone" /></span>
              <div>
                <h4>Phone</h4>
                <p>{siteConfig.phone}</p>
              </div>
            </a>
            <a href={`mailto:${siteConfig.email}`} className="contact-card">
              <span className="contact-icon"><Icon name="mail" /></span>
              <div>
                <h4>Email</h4>
                <p>{siteConfig.email}</p>
              </div>
            </a>
            <div className="contact-card">
              <span className="contact-icon"><Icon name="pin" /></span>
              <div>
                <h4>Office</h4>
                <p>{siteConfig.office}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
