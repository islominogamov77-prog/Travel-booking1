import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getDestinationById, updateDestination } from '../services/api';
import DestinationForm from '../components/DestinationForm';

const EditDestination = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchDestination = async () => {
      try {
        setLoading(true);
        const data = await getDestinationById(id);
        setDestination(data);
        setError(null);
      } catch (err) {
        setError('Failed to load destination. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDestination();
  }, [id]);

  const handleSubmit = async (formData) => {
    try {
      await updateDestination(id, formData);
      setSuccess(true);
      setError(null);
      // Redirect to dashboard after 2 seconds
      setTimeout(() => {
        navigate('/admin');
      }, 2000);
    } catch (err) {
      setError('Failed to update destination. Please try again.');
      console.error(err);
    }
  };

  if (loading) return <div className="loading">Loading destination...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!destination) return <div className="error">Destination not found</div>;

  return (
    <div className="edit-destination">
      <h2>Edit Destination</h2>
      
      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">Destination updated successfully! Redirecting...</div>}
      
      <DestinationForm 
        initialData={destination}
        onSubmit={handleSubmit} 
        buttonText="Update Destination"
      />
    </div>
  );
};

export default EditDestination;