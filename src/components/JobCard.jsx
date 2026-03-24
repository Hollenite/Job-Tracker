import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdEdit, MdDelete, MdBookmark, MdBookmarkBorder, MdLocationOn, MdAttachMoney, MdDateRange } from 'react-icons/md';
import { format } from 'date-fns';
import { getStatusColor, getPlatformIcon } from '../utils/helpers';
import { useApplications } from '../hooks/useApplications';
import './JobCard.css';
import { toast } from 'react-toastify';

const JobCard = ({ application }) => {
  const navigate = useNavigate();
  const { updateApplication, deleteApplication } = useApplications();
  const [imageError, setImageError] = useState(false);

  const {
    id,
    company,
    domain,
    role,
    location,
    salary,
    platform,
    status,
    appliedDate,
    bookmarked
  } = application;

  const handleToggleBookmark = (e) => {
    e.stopPropagation();
    updateApplication(id, { bookmarked: !bookmarked });
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this application?')) {
      deleteApplication(id);
      toast.success('Application deleted successfully');
    }
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    navigate(`/applications/${id}`);
  };

  const getBadgeClass = (status) => {
    switch (status) {
      case 'Applied': return 'badge badge-teal';
      case 'Interviewing': return 'badge badge-amber';
      case 'Offer': return 'badge badge-green';
      case 'Rejected': return 'badge badge-red';
      default: return 'badge badge-gray';
    }
  };

  const formattedDate = appliedDate ? format(new Date(appliedDate), 'MMM dd, yyyy') : 'N/A';
  const logoUrl = domain ? `https://logo.clearbit.com/${domain}` : null;
  const initial = company ? company.charAt(0).toUpperCase() : 'C';

  return (
    <div className="glass-panel job-card" onClick={() => navigate(`/applications/${id}`)}>
      <div className="job-card-header">
        <div className="job-card-company">
          {!imageError && logoUrl ? (
            <img 
              src={logoUrl} 
              alt={`${company} logo`} 
              className="job-card-logo"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="job-card-avatar">{initial}</div>
          )}
          <div>
            <h3 className="job-card-role">{role}</h3>
            <p className="job-card-company-name">
              {company} <span className="platform-icon" title={platform}>{getPlatformIcon(platform)}</span>
            </p>
          </div>
        </div>
        <div className="job-card-actions">
          <button className="btn-icon bookmark-btn" onClick={handleToggleBookmark} title={bookmarked ? "Remove bookmark" : "Bookmark"}>
            {bookmarked ? <MdBookmark className="bookmarked-icon" /> : <MdBookmarkBorder />}
          </button>
        </div>
      </div>
      
      <div className="job-card-details">
        <div className="job-card-detail-item">
          <MdLocationOn /> <span>{location || 'Not specified'}</span>
        </div>
        <div className="job-card-detail-item">
          <MdAttachMoney /> <span>{salary || 'Not specified'}</span>
        </div>
        <div className="job-card-detail-item">
          <MdDateRange /> <span>{formattedDate}</span>
        </div>
      </div>

      <div className="job-card-footer">
        <span className={getBadgeClass(status)}>{status}</span>
        <div className="job-card-actions-bottom">
          <button className="btn-icon edit-btn" onClick={handleEdit} title="Edit">
            <MdEdit />
          </button>
          <button className="btn-icon delete-btn" onClick={handleDelete} title="Delete">
            <MdDelete />
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
