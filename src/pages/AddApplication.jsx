import { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'react-toastify';
import { useApplications } from '../hooks/useApplications';
import './AddApplication.css';

const schema = yup.object({
  company: yup.string().required('Company Name is required'),
  role: yup.string().required('Job Role is required'),
  location: yup.string(),
  salary: yup.string(),
  platform: yup.string().required('Platform is required'),
  status: yup.string().required('Status is required'),
  appliedDate: yup.date().required('Applied Date is required').typeError('Invalid date format'),
  interviewDate: yup.date().nullable().transform((curr, orig) => orig === '' ? null : curr).typeError('Invalid date format'),
  notes: yup.string(),
}).required();

const AddApplication = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { applications, addApplication, updateApplication } = useApplications();
  const isEditMode = !!id;

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      status: 'Applied',
      platform: 'LinkedIn'
    }
  });

  useEffect(() => {
    if (isEditMode) {
      const appToEdit = applications.find(app => app.id === id);
      if (appToEdit) {
        reset({
          ...appToEdit,
          appliedDate: appToEdit.appliedDate ? appToEdit.appliedDate.split('T')[0] : '',
          interviewDate: appToEdit.interviewDate ? appToEdit.interviewDate.split('T')[0] : ''
        });
      } else {
        toast.error('Application not found');
        navigate('/applications');
      }
    }
  }, [id, applications, isEditMode, reset, navigate]);

  const onSubmit = (data) => {
    const formattedData = {
      ...data,
      domain: data.company.toLowerCase().replace(/\\s+/g, '') + '.com',
      appliedDate: data.appliedDate.toISOString(),
      interviewDate: data.interviewDate ? data.interviewDate.toISOString() : null,
      bookmarked: isEditMode ? applications.find(a => a.id === id)?.bookmarked || false : false
    };

    if (isEditMode) {
      updateApplication(id, formattedData);
      toast.success('Application updated successfully');
    } else {
      addApplication(formattedData);
      toast.success('Application added successfully');
    }
    navigate('/applications');
  };

  return (
    <div className="page-container container form-page">
      <div className="flex justify-between items-center mb-6">
        <h1 className="page-title" style={{ marginBottom: 0 }}>
          {isEditMode ? 'Edit Application' : 'New Application'}
        </h1>
        <button className="btn btn-outline" onClick={() => navigate('/applications')}>
          Cancel
        </button>
      </div>

      <div className="glass-panel form-panel">
        <form onSubmit={handleSubmit(onSubmit)} className="application-form">
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Company Name *</label>
              <input type="text" className="form-input" {...register('company')} />
              {errors.company && <span className="form-error">{errors.company.message}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Job Role *</label>
              <input type="text" className="form-input" {...register('role')} />
              {errors.role && <span className="form-error">{errors.role.message}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Location</label>
              <input type="text" className="form-input" placeholder="e.g. New York, NY or Remote" {...register('location')} />
            </div>

            <div className="form-group">
              <label className="form-label">Salary Range</label>
              <input type="text" className="form-input" placeholder="e.g. $100k - $120k" {...register('salary')} />
            </div>

            <div className="form-group">
              <label className="form-label">Platform *</label>
              <select className="form-select" {...register('platform')}>
                <option value="LinkedIn">LinkedIn</option>
                <option value="Company Website">Company Website</option>
                <option value="Referral">Referral</option>
                <option value="Job Board">Job Board</option>
              </select>
              {errors.platform && <span className="form-error">{errors.platform.message}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Status *</label>
              <select className="form-select" {...register('status')}>
                <option value="Applied">Applied</option>
                <option value="Interviewing">Interviewing</option>
                <option value="Offer">Offer</option>
                <option value="Rejected">Rejected</option>
              </select>
              {errors.status && <span className="form-error">{errors.status.message}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Applied Date *</label>
              <input type="date" className="form-input" {...register('appliedDate')} />
              {errors.appliedDate && <span className="form-error">{errors.appliedDate.message}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Interview Date</label>
              <input type="date" className="form-input" {...register('interviewDate')} />
              {errors.interviewDate && <span className="form-error">{errors.interviewDate.message}</span>}
            </div>
          </div>

          <div className="form-group full-width">
            <label className="form-label">Notes</label>
            <textarea className="form-textarea" rows="4" {...register('notes')}></textarea>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary submit-btn">
              {isEditMode ? 'Save Changes' : 'Add Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddApplication;
