import axios from 'axios';

const API_URL = 'https://6918854821a963594870535f.mockapi.io/destinations';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Get all destinations
export const getDestinations = async () => {
  try {
    const response = await api.get('/');
    return response.data;
  } catch (error) {
    console.error('Error fetching destinations:', error);
    throw error;
  }
};

// Get single destination by ID
export const getDestinationById = async (id) => {
  try {
    const response = await api.get(`/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching destination:', error);
    throw error;
  }
};

// Create new destination
export const createDestination = async (destinationData) => {
  try {
    const response = await api.post('/', destinationData);
    return response.data;
  } catch (error) {
    console.error('Error creating destination:', error);
    throw error;
  }
};

// Update destination
export const updateDestination = async (id, destinationData) => {
  try {
    const response = await api.put(`/${id}`, destinationData);
    return response.data;
  } catch (error) {
    console.error('Error updating destination:', error);
    throw error;
  }
};

// Delete destination
export const deleteDestination = async (id) => {
  try {
    const response = await api.delete(`/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting destination:', error);
    throw error;
  }
};