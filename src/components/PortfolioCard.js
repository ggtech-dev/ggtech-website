import React from 'react';
import Icon from './Icon';
import './PortfolioCard.css';

function displayDomain(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

function PortfolioCard({ project }) {
  const domain = displayDomain(project.url);

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="pf-card"
    >
      <div className="pf-preview">
        {project.image ? (
          <img src={project.image} alt={`${project.name} screenshot`} />
        ) : (
          <div className="pf-browser">
            <div className="pf-browser-bar">
              <span /><span /><span />
              <em>{domain}</em>
            </div>
            <div className="pf-browser-body">
              <strong>{project.name}</strong>
              <i /><i /><i />
            </div>
          </div>
        )}
        {project.sample && <span className="pf-sample">Sample</span>}
      </div>

      <div className="pf-body">
        <span className="pf-category">{project.category}</span>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <span className="pf-link">
          Visit website <Icon name="external" size={15} />
        </span>
      </div>
    </a>
  );
}

export default PortfolioCard;
