import { useState, useEffect } from 'react'
import Header from './components/Header';
import StatsBar from './components/StatsBar';
import ApplicationForm from './components/ApplicationForm';
import ApplicationList from './components/ApplicationList';
import api from './api/axios';

const App = () => {
  const [applications, setApplications] = useState([]);
  const [isloading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const handleAddApplication = (newApplication) => {
    setApplications(prev => [...prev, newApplication]);
  };

  const handleUpdateApplication = (updatedApplication) => {
    const updatedApplications = applications.map(app => app._id === updatedApplication._id ? updatedApplication : app);
    setApplications(updatedApplications);
  };

  const handleDeleteApplication = (deletedApplicationId) => {
    const filteredApplications = applications.filter(app => app._id !== deletedApplicationId);
    setApplications(filteredApplications);
  };

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setIsLoading(true);
        const response = await api.get('/api/jobs');
        setApplications(response.data.data);

      }
      catch (err) {
        console.error("Database fetch failed:", err);
        setError(err.response?.data?.message || err.message || "An error occurred");
      }
      finally {
        setIsLoading(false);
      }
    }

    fetchApplications();
  }, []);

  return (
    <div>
      <Header />
      {
        isloading ? (
          <div className='flex flex-col items-center justify-center min-h-screen bg-app-bg p-4 text-txt-sub'>
            <div className='animate-spin rounded-full h-10 w-10 border-b-2 border-app-accent mb-4'></div>
            <p className='text-sm font-medium font-body tracking-wide'>Syncing with applications infrastructure...</p>
          </div>
        ) : error ? (
            <div className='flex flex-col items-center justify-center min-h-screen bg-app-bg p-6 text-center'>
              <div className='max-w-md p-6 bg-red-500/10 border border-red-500/20 text-red-500 rounded-2xl shadow-sm'>
                <h2 className='text-lg font-bold font-display mb-2'>⚠️ Systems Interruption</h2>
                <p className='text-sm font-body leading-relaxed mb-4'>{error}</p>
                <button onClick={() => window.location.reload()} className='px-4 py-2 bg-red-500 text-white text-xs font-semibold
            rounded-xl hover:bg-red-600 transition-colors duration-300'
                >Retry</button>
              </div>
            </div>
        ) : (
          <div>
            <StatsBar applications={ applications }/>
            <ApplicationForm onAdd={ handleAddApplication } />
            <ApplicationList applications={ applications } onUpdate={ handleUpdateApplication } onDelete={ handleDeleteApplication } />
          </div>
        )
      }
    </div>
  )
}

export default App
