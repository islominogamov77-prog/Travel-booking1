import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getDestinationById } from '../services/api';

const DestinationDetails = () => {
  const { id } = useParams();
  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDestination = async () => {
      try {
        setLoading(true);
        const data = await getDestinationById(id);
        setDestination(data);
        setError(null);
      } catch (err) {
        setError('Failed to load destination details. Please try again.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDestination();
  }, [id]);

  if (loading) return <div className="loading">Loading destination details...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!destination) return <div className="error">Destination not found</div>;

  return (
    <div className="destination-details">
      <div className="details-header">
        <h2>{destination.name}</h2>
        <Link to="/admin" className="btn btn-secondary">Back to Dashboard</Link>
      </div>

      <div className="details-content">
        <div className="details-image">
          <img 
            src={destination.image || 'https://via.placeholder.com/600x400'} 
            alt={destination.name}
          />
        </div>
        
        <div className="details-info">
          <div className="info-row">
            <strong>Country:</strong>
            <span>{destination.country}</span>
          </div>
          
          <div className="info-row">
            <strong>Price:</strong>
            <span>${destination.price}</span>
          </div>
          
          <div className="info-row description">
            <strong>Description:</strong>
            <p>{destination.description}</p>
          </div>
          
          <div className="info-row">
            <strong>ID:</strong>
            <span className="id">{destination.id}</span>
          </div>
        </div>
      </div>

      <div className="details-actions">
        <Link to={`/admin/edit/${destination.id}`} className="btn btn-edit">
          Edit Destination
        </Link>
      </div>
    </div>
  );
};

export default DestinationDetails;