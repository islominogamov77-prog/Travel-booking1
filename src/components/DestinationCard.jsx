import React from 'react';
import { Link } from 'react-router-dom';

const DestinationCard = ({ destination, onDelete }) => {
  return (
    <div className="destination-card">
      <img 
        src={destination.image || 'https://via.placeholder.com/300x200'} 
        alt={destination.name}
        className="destination-image"
      />
      <div className="destination-content">
        <h3 className="destination-name">{destination.name}</h3>
        <p className="destination-country">{destination.country}</p>
        <p className="destination-price">${destination.price}</p>
        <p className="destination-description">
          {destination.description?.substring(0, 100)}...
        </p>
        <div className="card-actions">
          <Link to={`/admin/destination/${destination.id}`} className="btn btn-info">
            More Info
          </Link>
          <Link to={`/admin/edit/${destination.id}`} className="btn btn-edit">
            Edit
          </Link>
          <button 
            onClick={() => onDelete(destination.id)} 
            className="btn btn-delete"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;