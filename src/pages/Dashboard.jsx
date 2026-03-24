import { useApplications } from '../hooks/useApplications';
import { StatusPieChart, MonthlyBarChart } from '../components/Charts';
import { MdWork, MdEvent, MdCheckCircle, MdCancel } from 'react-icons/md';
import './Dashboard.css';

const StatCard = ({ title, value, icon, colorClass }) => (
  <div className="glass-panel stat-card">
    <div className={`stat-icon-wrapper ${colorClass}`}>
      {icon}
    </div>
    <div>
      <p className="stat-title">{title}</p>
      <h3 className="stat-value">{value}</h3>
    </div>
  </div>
);

const Dashboard = () => {
  const { applications, loading } = useApplications();

  if (loading) {
    return <div className="page-container container flex justify-center items-center"><p>Loading dashboard...</p></div>;
  }

  const stats = {
    total: applications.length,
    interviews: applications.filter(a => a.status === 'Interviewing').length,
    offers: applications.filter(a => a.status === 'Offer').length,
    rejections: applications.filter(a => a.status === 'Rejected').length,
  };

  return (
    <div className="page-container container">
      <h1 className="page-title">Dashboard</h1>
      
      <div className="stats-grid">
        <StatCard 
          title="Total Applications" 
          value={stats.total} 
          icon={<MdWork />} 
          colorClass="text-teal bg-teal-light" 
        />
        <StatCard 
          title="Interviews" 
          value={stats.interviews} 
          icon={<MdEvent />} 
          colorClass="text-amber bg-amber-light" 
        />
        <StatCard 
          title="Offers" 
          value={stats.offers} 
          icon={<MdCheckCircle />} 
          colorClass="text-green bg-green-light" 
        />
        <StatCard 
          title="Rejections" 
          value={stats.rejections} 
          icon={<MdCancel />} 
          colorClass="text-red bg-red-light" 
        />
      </div>

      <div className="charts-grid">
        <StatusPieChart applications={applications} />
        <MonthlyBarChart applications={applications} />
      </div>
    </div>
  );
};

export default Dashboard;
