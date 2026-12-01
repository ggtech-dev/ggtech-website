import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Icon from './Icon';
import servicesData from '../data/servicesData';
import siteConfig from '../data/siteConfig';
import usePageMeta from '../usePageMeta';
import NotFound from './NotFound';
import './ServiceDetail.css';

function ServiceDetail() {
  const { id } = useParams();
  const service = servicesData.find((s) => s.id === id);

  usePageMeta(service ? service.title : 'Page Not Found', service?.shortDesc);

  if (!service) {
    return (
      <NotFound message="Sorry, the service you're looking for doesn't exist or may have moved." />
    );
  }

  const otherServices = servicesData.filter((s) => s.id !== service.id);

  return (
    <>
      <Header />

      <section
        className="sd-hero"
        style={{ backgroundImage: `url(${service.image})` }}
      >
        <div className="container sd-hero-inner">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/#services">Services</Link>
            <span>/</span>
            <span aria-current="page">{service.title}</span>
          </nav>
          <span
            className="sd-hero-icon icon-tile-color"
            style={{ '--c1': service.colors[0], '--c2': service.colors[1] }}
          >
            <Icon name={service.id} size={28} />
          </span>
          <h1>{service.title}</h1>
          <p>{service.shortDesc}</p>
        </div>
      </section>

      <main className="container sd-body">
        <div className="sd-main">
          <span className="eyebrow">What We Offer</span>
          <h2>Everything you need, delivered end to end</h2>
          <ul className="sd-features">
            {service.details.map((point) => (
              <li key={point}>
                <span className="sd-check">
                  <Icon name="check" size={16} />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <aside className="sd-sidebar">
          <div className="sd-cta-card">
            <h3>Discuss your project</h3>
            <p>
              Talk to our team about your requirements and get a tailored
              solution.
            </p>
            <a href={`mailto:${siteConfig.email}`} className="btn btn-light">
              <Icon name="mail" size={18} /> {siteConfig.email}
            </a>
            <a href={siteConfig.phoneHref} className="btn btn-outline-light">
              <Icon name="phone" size={18} /> {siteConfig.phone}
            </a>
          </div>

          <div className="sd-other">
            <h3>Other Services</h3>
            <ul>
              {otherServices.map((s) => (
                <li key={s.id}>
                  <Link to={`/service/${s.id}`}>
                    <span
                      className="sd-other-icon icon-tile-color"
                      style={{ '--c1': s.colors[0], '--c2': s.colors[1] }}
                    >
                      <Icon name={s.id} size={16} />
                    </span>
                    <span>{s.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </main>

      <Footer />
    </>
  );
}

export default ServiceDetail;
