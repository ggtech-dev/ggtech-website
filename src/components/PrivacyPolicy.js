import React from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import siteConfig from '../data/siteConfig';
import usePageMeta from '../usePageMeta';
import './PrivacyPolicy.css';

const LAST_UPDATED = '1 December 2026';

function PrivacyPolicy() {
  usePageMeta(
    'Privacy Policy',
    'How GGTech Software Solutions collects, uses and protects your personal information.'
  );

  return (
    <>
      <Header />

      <section className="pp-hero">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span aria-current="page">Privacy Policy</span>
          </nav>
          <h1>Privacy Policy</h1>
          <p>Last updated: {LAST_UPDATED}</p>
        </div>
      </section>

      <main className="container pp-body">
        <p>
          {siteConfig.name} ("GGTech", "we", "us") respects your privacy. This
          policy explains what information we collect when you use{' '}
          <strong>ggtech.info</strong> or contact us, and how we use it.
        </p>

        <h2>1. Information we collect</h2>
        <ul>
          <li>
            <strong>Booking and enquiry details.</strong> When you book a career
            guidance session, the details you enter (such as name, phone number,
            who the session is for, preferred date and message) are sent to us
            through WhatsApp. Our website does not store this form data itself.
          </li>
          <li>
            <strong>Communications.</strong> When you call, email or message us
            on WhatsApp, we receive your contact details and the information you
            choose to share.
          </li>
          <li>
            <strong>Website usage.</strong> We use Google Analytics, which uses
            cookies to collect anonymous information such as pages visited,
            device type and approximate location, to help us improve the website.
          </li>
        </ul>

        <h2>2. How we use your information</h2>
        <ul>
          <li>To respond to your enquiries and schedule guidance sessions.</li>
          <li>To provide our career guidance, software and website services.</li>
          <li>To improve our website and services.</li>
        </ul>

        <h2>3. Sharing of information</h2>
        <p>
          We do not sell or rent your personal information. Messages sent through
          WhatsApp and usage data collected by Google Analytics are processed by
          those services under their own privacy policies.
        </p>

        <h2>4. Students and children</h2>
        <p>
          Our career guidance services include school students. For students
          under 18, we ask that a parent or guardian provides the booking details
          and is involved in the guidance process.
        </p>

        <h2>5. Data retention and security</h2>
        <p>
          We keep your information only as long as needed to provide our services
          and respond to you, and we take reasonable steps to protect it.
        </p>

        <h2>6. Your choices and rights</h2>
        <p>
          You can ask us to access, correct or delete the personal information we
          hold about you. You can also block or delete cookies in your browser
          settings.
        </p>

        <h2>7. Contact us</h2>
        <p>
          For any privacy questions or requests, contact us at{' '}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or{' '}
          <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>.
          <br />
          {siteConfig.name}, {siteConfig.office}, India.
        </p>

        <h2>8. Changes to this policy</h2>
        <p>
          We may update this policy from time to time. The latest version will
          always be available on this page.
        </p>
      </main>

      <Footer />
    </>
  );
}

export default PrivacyPolicy;
