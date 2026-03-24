import { useApplications } from '../hooks/useApplications';
import { StatusPieChart, MonthlyBarChart } from '../components/Charts';

const Analytics = () => {
  const { applications, loading } = useApplications();

  if (loading) {
    return <div className="page-container container flex justify-center items-center"><p>Loading analytics...</p></div>;
  }

  return (
    <div className="page-container container">
      <h1 className="page-title">Analytics</h1>
      
      <div className="analytics-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-6)' }}>
        <StatusPieChart applications={applications} />
        <MonthlyBarChart applications={applications} />
      </div>
    </div>
  );
};

export default Analytics;
