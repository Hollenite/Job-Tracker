import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';
import { format, parseISO } from 'date-fns';
import './Charts.css';

const COLORS = {
  Applied: '#0d9488', // teal
  Interviewing: '#f59e0b', // amber
  Offer: '#10b981', // green
  Rejected: '#ef4444' // red
};

export const StatusPieChart = ({ applications }) => {
  const data = Object.entries(
    applications.reduce((acc, app) => {
      acc[app.status] = (acc[app.status] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  if (data.length === 0) {
    return <div className="no-data-msg">No data available</div>;
  }

  return (
    <div className="chart-container glass-panel">
      <h3 className="chart-title">Application By Status</h3>
      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[entry.name] || '#6b7280'} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}/>
            <Legend verticalAlign="bottom" height={36} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const MonthlyBarChart = ({ applications }) => {
  const dataMap = applications.reduce((acc, app) => {
    if (!app.appliedDate) return acc;
    const month = format(parseISO(app.appliedDate), 'MMM yyyy');
    acc[month] = (acc[month] || 0) + 1;
    return acc;
  }, {});

  const data = Object.entries(dataMap)
    .map(([name, Applications]) => ({ name, Applications }))
    .sort((a, b) => new Date(a.name) - new Date(b.name));

  if (data.length === 0) {
    return <div className="no-data-msg">No data available</div>;
  }

  return (
    <div className="chart-container glass-panel">
      <h3 className="chart-title">Applications Per Month</h3>
      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} allowDecimals={false} />
            <Tooltip 
              cursor={{ fill: 'rgba(13, 148, 136, 0.05)' }}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
            />
            <Bar dataKey="Applications" fill="var(--color-primary)" radius={[4, 4, 0, 0]} barSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
