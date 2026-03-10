import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createDestination } from '../services/api';
import DestinationForm from '../components/DestinationForm';

const CreateDestination = () => {
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (formData) => {
    try {
      await createDestination(formData);
      setSuccess(true);
      setError(null);
      // Redirect to dashboard after 2 seconds
      setTimeout(() => {
        navigate('/admin');
      }, 2000);
    } catch (err) {
      setError('Failed to create destination. Please try again.');
      console.error(err);
    }
  };

  return (
    <div className="create-destination">
      <h2>Create New Destination</h2>
      
      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">Destination created successfully! Redirecting...</div>}
      
      <DestinationForm 
        onSubmit={handleSubmit} 
        buttonText="Create Destination"
      />
    </div>
  );
};

export default CreateDestination;