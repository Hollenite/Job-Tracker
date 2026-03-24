import './Filters.css';

const Filters = ({ filters, onFilterChange }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({ ...filters, [name]: value });
  };

  return (
    <div className="filters-container">
      <select 
        name="status" 
        className="form-select filter-select"
        value={filters.status}
        onChange={handleChange}
      >
        <option value="">All Statuses</option>
        <option value="Applied">Applied</option>
        <option value="Interviewing">Interviewing</option>
        <option value="Offer">Offer</option>
        <option value="Rejected">Rejected</option>
      </select>
      
      <select 
        name="platform" 
        className="form-select filter-select"
        value={filters.platform}
        onChange={handleChange}
      >
        <option value="">All Platforms</option>
        <option value="LinkedIn">LinkedIn</option>
        <option value="Company Website">Company Website</option>
        <option value="Referral">Referral</option>
        <option value="Job Board">Job Board</option>
      </select>

      <select 
        name="locationType" 
        className="form-select filter-select"
        value={filters.locationType}
        onChange={handleChange}
      >
        <option value="">All Locations</option>
        <option value="Remote">Remote</option>
        <option value="On-site">On-site</option>
        <option value="Hybrid">Hybrid</option>
      </select>

      <select 
        name="sortBy" 
        className="form-select filter-select"
        value={filters.sortBy}
        onChange={handleChange}
      >
        <option value="appliedDate">Sort by: Date (Newest)</option>
        <option value="appliedDateAsc">Sort by: Date (Oldest)</option>
        <option value="salary">Sort by: Salary</option>
        <option value="company">Sort by: Company</option>
      </select>
    </div>
  );
};

export default Filters;
