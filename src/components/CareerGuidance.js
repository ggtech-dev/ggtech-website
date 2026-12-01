import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Icon from './Icon';
import { audiences, offerings, bookingFor } from '../data/careerData';
import siteConfig from '../data/siteConfig';
import usePageMeta from '../usePageMeta';
import './CareerGuidance.css';

const emptyForm = { name: '', phone: '', forWhom: bookingFor[0], date: '', message: '' };

function CareerGuidance() {
  usePageMeta(
    'Career Guidance for Students & Parents in Karimnagar',
    'Career guidance for school students (Class 1-12), graduates and parents in Karimnagar, Telangana. Book a one-on-one session with GGTech.'
  );
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !/^[+\d\s-]{10,15}$/.test(form.phone.trim())) {
      setError('Please enter your name and a valid phone number.');
      return;
    }
    setError('');

    const lines = [
      'Hello GGTech, I would like to book a Career Guidance session.',
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Session for: ${form.forWhom}`,
      form.date && `Preferred date: ${form.date}`,
      form.message.trim() && `Message: ${form.message.trim()}`,
    ].filter(Boolean);

    window.open(
      `${siteConfig.whatsappHref}?text=${encodeURIComponent(lines.join('\n'))}`,
      '_blank',
      'noopener,noreferrer'
    );
    setSent(true);
    setForm(emptyForm);
  };

  return (
    <>
      <Header />

      {/* Hero */}
      <section className="cg-hero">
        <div className="container cg-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span aria-current="page">Career Guidance</span>
          </nav>
          <span className="hero-badge">For Students &amp; Parents</span>
          <h1>
            Career Guidance for <span>Every Stage</span>
          </h1>
          <p>
            From Class 1 to graduation, we help students and parents make
            confident, well-informed decisions about education and careers.
          </p>
          <div className="hero-actions">
            <a href="#book" className="btn btn-primary">
              <Icon name="calendar" size={18} /> Book a Session
            </a>
            <a
              href={siteConfig.whatsappChatHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <Icon name="whatsapp" size={18} /> WhatsApp Us
            </a>
            <a href={siteConfig.phoneHref} className="btn btn-outline-light">
              <Icon name="phone" size={18} /> {siteConfig.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Who we guide */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Who We Guide</span>
            <h2>Guidance for students and parents</h2>
            <p>Personal guidance tailored to every stage of a student's journey.</p>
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

      {/* How we help */}
      <section className="section section-alt">
        <div className="container cg-help">
          <div>
            <span className="eyebrow">How We Help</span>
            <h2>The right direction, at the right time</h2>
            <p>
              Every student is different. Our sessions focus on the student's
              interests, strengths and goals, and involve parents in the decisions
              that matter.
            </p>
          </div>
          <ul className="cg-offer-list">
            {offerings.map((item) => (
              <li key={item}>
                <span className="sd-check"><Icon name="check" size={16} /></span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Booking */}
      <section id="book" className="section">
        <div className="container cg-book">
          <div className="cg-book-info">
            <span className="eyebrow">Book a Session</span>
            <h2>Book your career guidance session</h2>
            <p>
              Fill in your details and we'll confirm your session on WhatsApp.
              You can also call or email us directly.
            </p>
            <div className="cg-contact-list">
              <a href={siteConfig.phoneHref}>
                <span className="icon-tile"><Icon name="phone" /></span>
                <div><small>Call us</small>{siteConfig.phone}</div>
              </a>
              <a href={`mailto:${siteConfig.email}`}>
                <span className="icon-tile"><Icon name="mail" /></span>
                <div><small>Email us</small>{siteConfig.email}</div>
              </a>
              <div>
                <span className="icon-tile"><Icon name="pin" /></span>
                <div><small>Office</small>{siteConfig.office}</div>
              </div>
            </div>
          </div>

          <form className="cg-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <label>
                Full name *
                <input type="text" value={form.name} onChange={update('name')} placeholder="Student or parent name" />
              </label>
              <label>
                Phone number *
                <input type="tel" value={form.phone} onChange={update('phone')} placeholder="+91 98765 43210" />
              </label>
            </div>
            <div className="form-row">
              <label>
                Session for
                <select value={form.forWhom} onChange={update('forWhom')}>
                  {bookingFor.map((o) => <option key={o}>{o}</option>)}
                </select>
              </label>
              <label>
                Preferred date
                <input type="date" value={form.date} onChange={update('date')} />
              </label>
            </div>
            <label>
              Message (optional)
              <textarea rows="4" value={form.message} onChange={update('message')} placeholder="Tell us about the student's class, interests or questions" />
            </label>

            {error && <p className="form-error">{error}</p>}
            {sent && !error && (
              <p className="form-success">
                WhatsApp has opened with your booking details. Please press send
                there, and we'll confirm your session shortly.
              </p>
            )}

            <button type="submit" className="btn btn-primary">
              <Icon name="calendar" size={18} /> Book via WhatsApp
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default CareerGuidance;
