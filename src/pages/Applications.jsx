import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdAdd } from 'react-icons/md';
import { useApplications } from '../hooks/useApplications';
import JobCard from '../components/JobCard';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';
import './Applications.css';

const Applications = () => {
  const { applications } = useApplications();
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    status: '',
    platform: '',
    locationType: '',
    sortBy: 'appliedDate'
  });

  const filteredApplications = useMemo(() => {
    return applications
      .filter((app) => {
        if (activeTab === 'All') return true;
        if (activeTab === 'Applied') return app.status === 'Applied';
        if (activeTab === 'Interviewing') return app.status === 'Interviewing';
        if (activeTab === 'Offer') return app.status === 'Offer';
        if (activeTab === 'Rejected') return app.status === 'Rejected';
        return true;
      })
      .filter((app) => {
        if (filters.status && app.status !== filters.status) return false;
        if (filters.platform && app.platform !== filters.platform) return false;
        if (filters.locationType) {
          const loc = (app.location || '').toLowerCase();
          const target = filters.locationType.toLowerCase();
          if (target === 'remote' && !loc.includes('remote')) return false;
          if (target === 'on-site' && (loc.includes('remote') || loc.includes('hybrid'))) return false;
          if (target === 'hybrid' && !loc.includes('hybrid')) return false;
        }
        
        if (searchTerm) {
          const lowerTerm = searchTerm.toLowerCase();
          return (
            (app.company && app.company.toLowerCase().includes(lowerTerm)) ||
            (app.role && app.role.toLowerCase().includes(lowerTerm))
          );
        }
        return true;
      })
      .sort((a, b) => {
        switch (filters.sortBy) {
          case 'appliedDateDesc':
          case 'appliedDate':
            return new Date(b.appliedDate) - new Date(a.appliedDate);
          case 'appliedDateAsc':
            return new Date(a.appliedDate) - new Date(b.appliedDate);
          case 'company':
            return a.company.localeCompare(b.company);
          case 'salary':
            return (b.salary ? 1 : 0) - (a.salary ? 1 : 0);
          default:
            return 0;
        }
      });
  }, [applications, activeTab, filters, searchTerm]);

  const tabs = ['All', 'Applied', 'Interviewing', 'Offer', 'Rejected'];

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="page-container container">
      <div className="flex justify-between items-center mb-6 header-wrap">
        <h1 className="page-title" style={{ marginBottom: 0 }}>Applications</h1>
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/applications/new')}
        >
          <MdAdd /> New Application
        </button>
      </div>

      <div className="glass-panel main-panel">
        <div className="tabs-container">
          {tabs.map(tab => (
            <button
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="controls-section">
          <SearchBar onSearch={handleSearch} />
          <Filters filters={filters} onFilterChange={handleFilterChange} />
        </div>

        <div className="applications-grid">
          {filteredApplications.length > 0 ? (
            filteredApplications.map(app => (
              <JobCard key={app.id} application={app} />
            ))
          ) : (
            <div className="no-results">
              <p>No applications found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Applications;
