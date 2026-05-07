import React from 'react';
import { Star, MapPin, ShieldCheck, ChevronRight } from 'lucide-react';
import './ProviderCard.css';

const ProviderCard = ({ provider, onClick }) => {
  return (
    <div className="provider-card glass-panel" onClick={onClick}>
      <div className="card-header">
        <div className="card-avatar">{provider.logoText}</div>
        <div className="card-title-group">
          <div className="card-title-row">
            <h3>{provider.name}</h3>
            <div className="card-rating">
              <Star size={14} fill="currentColor" color="var(--accent-teal)" className="star-icon" />
              <span>{provider.rating}</span>
            </div>
          </div>
          <div className="card-meta">
            <span className="meta-item"><MapPin size={12}/> {provider.areaOfOperations[0]}{provider.areaOfOperations.length > 1 ? ' +' : ''}</span>
            <span className="meta-item"><ShieldCheck size={12}/> {provider.certifications.length} Certs</span>
          </div>
        </div>
      </div>
      
      <div className="card-body">
        <p className="description-truncate">{provider.description}</p>
        
        <div className="industries-list">
          {provider.industries.map(ind => (
            <span key={ind} className="pill">{ind}</span>
          ))}
        </div>
      </div>
      
      <div className="card-footer">
        <div className="pricing-info">
          <span className="price-label">Starts at</span>
          <span className="price-value">{provider.pricing.split(' ')[0]}</span>
        </div>
        <button className="btn view-btn">
          View Profile <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default ProviderCard;
