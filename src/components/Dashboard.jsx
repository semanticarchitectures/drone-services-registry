import React, { useState, useMemo } from 'react';
import { Search, Filter, MapPin, Award, ShieldCheck, ChevronRight } from 'lucide-react';
import { providers, industriesList } from '../data/providers';
import ProviderCard from './ProviderCard';
import './Dashboard.css';

const Dashboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('All');
  const [selectedProviderId, setSelectedProviderId] = useState(null);

  const filteredProviders = useMemo(() => {
    return providers.filter(provider => {
      const matchesSearch = provider.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            provider.services.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesIndustry = selectedIndustry === 'All' || provider.industries.includes(selectedIndustry);
      
      return matchesSearch && matchesIndustry;
    });
  }, [searchTerm, selectedIndustry]);

  if (selectedProviderId) {
    const provider = providers.find(p => p.id === selectedProviderId);
    return (
      <div className="provider-detail-view fade-in">
        <button className="btn back-btn" onClick={() => setSelectedProviderId(null)}>
          &larr; Back to Directory
        </button>
        <div className="detail-header glass-panel">
          <div className="detail-title">
            <div className="big-avatar">{provider.logoText}</div>
            <div>
              <h2>{provider.name}</h2>
              <div className="rating-row">
                <span className="star">★</span> {provider.rating} ({provider.reviews} reviews)
              </div>
            </div>
          </div>
          <button className="btn btn-primary">Request Quote</button>
        </div>
        
        <div className="detail-grid">
          <div className="detail-main glass-panel">
            <h3>About</h3>
            <p>{provider.description}</p>
            
            <h3 className="mt-4">Services</h3>
            <div className="services-grid">
              {provider.services.map(s => (
                <div key={s} className="service-item glass-panel">
                  <div className="service-icon">
                     <Award size={18} />
                  </div>
                  <span>{s}</span>
                </div>
              ))}
            </div>

            <h3 className="mt-4">Pricing & Schedule</h3>
            <div className="info-box glass-panel">
              <p><strong>Pricing:</strong> {provider.pricing}</p>
              <p><strong>Availability:</strong> {provider.schedule}</p>
            </div>
          </div>
          
          <div className="detail-sidebar glass-panel">
            <h3>Operations & Compliance</h3>
            
            <div className="sidebar-section">
              <h4><MapPin size={16} /> Area of Operations</h4>
              <ul className="unstyled-list">
                {provider.areaOfOperations.map(area => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>

            <div className="sidebar-section">
              <h4><ShieldCheck size={16} /> Certifications</h4>
              <ul className="unstyled-list">
                {provider.certifications.map(cert => (
                  <li key={cert}>{cert}</li>
                ))}
              </ul>
            </div>

            <div className="sidebar-section">
              <h4><ShieldCheck size={16} /> Insurance</h4>
              <p>{provider.insurance}</p>
            </div>

            <div className="sidebar-section">
              <h4>Equipment</h4>
              <div className="pill-container">
                {provider.equipment.map(eq => (
                   <span key={eq} className="pill teal">{eq}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="dashboard-container fade-in">
      <div className="dashboard-hero">
        <h2>Drone Services Registry</h2>
        <p>Find the best drone operators for your next project, verified and ready to deploy.</p>
        
        <div className="search-bar-container glass-panel">
          <Search size={20} color="var(--text-secondary)" />
          <input 
            type="text" 
            placeholder="Search by provider name or service type..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filters-container">
          <button 
            className={`filter-pill ${selectedIndustry === 'All' ? 'active' : ''}`}
            onClick={() => setSelectedIndustry('All')}
          >
            All Industries
          </button>
          {industriesList.map(ind => (
            <button 
              key={ind}
              className={`filter-pill ${selectedIndustry === ind ? 'active' : ''}`}
              onClick={() => setSelectedIndustry(ind)}
            >
              {ind}
            </button>
          ))}
        </div>
      </div>

      <div className="results-header">
        <h3>{filteredProviders.length} Providers Found</h3>
      </div>

      <div className="providers-grid">
        {filteredProviders.map(provider => (
          <ProviderCard 
            key={provider.id} 
            provider={provider} 
            onClick={() => setSelectedProviderId(provider.id)} 
          />
        ))}
        {filteredProviders.length === 0 && (
          <div className="no-results glass-panel">
            <p>No providers match your search criteria.</p>
            <button className="btn" onClick={() => {setSearchTerm(''); setSelectedIndustry('All');}}>Clear Filters</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
