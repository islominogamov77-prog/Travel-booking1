import React, { useState, useEffect } from 'react';
import { getDestinations, deleteDestination } from '../services/api';
import DestinationCard from '../components/DestinationCard';

const AdminDashboard = () => {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDestinations = async () => {
    try {
      setLoading(true);
      const data = await getDestinations();
      setDestinations(data);
      setError(null);
    } catch (err) {
      setError('Failed to load destinations. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDestinations();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this destination?')) {
      try {
        await deleteDestination(id);
        // Refresh the list after deletion
        fetchDestinations();
      } catch (err) {
        setError('Failed to delete destination. Please try again.');
        console.error(err);
      }
    }
  };

  if (loading) return <div className="loading">Loading destinations...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Destinations Dashboard</h2>
        <p>Manage all your travel destinations</p>
      </div>
      
      {destinations.length === 0 ? (
        <div className="empty-state">
          <p>No destinations found. Create your first destination!</p>
        </div>
      ) : (
        <div className="destinations-grid">
          {destinations.map(destination => (
            <DestinationCard 
              key={destination.id} 
              destination={destination} 
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;