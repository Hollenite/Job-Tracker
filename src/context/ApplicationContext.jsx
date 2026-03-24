import { createContext, useEffect, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { fetchPlaceholderApplications } from '../services/api';

export const ApplicationContext = createContext();

export const ApplicationProvider = ({ children }) => {
  const [applications, setApplications] = useLocalStorage('job-applications', []);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initData = async () => {
      if (applications.length === 0) {
        const placeholderData = await fetchPlaceholderApplications();
        if (placeholderData.length > 0) {
          setApplications(placeholderData);
        }
      }
      setLoading(false);
    };
    initData();
  }, []);

  const addApplication = (application) => {
    const newApp = { ...application, id: crypto.randomUUID() };
    setApplications((prev) => [newApp, ...prev]);
  };

  const updateApplication = (id, updatedData) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, ...updatedData } : app))
    );
  };

  const deleteApplication = (id) => {
    setApplications((prev) => prev.filter((app) => app.id !== id));
  };

  return (
    <ApplicationContext.Provider
      value={{
        applications,
        loading,
        addApplication,
        updateApplication,
        deleteApplication,
      }}
    >
      {children}
    </ApplicationContext.Provider>
  );
};
