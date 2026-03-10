import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import AdminDashboard from './pages/AdminDashboard';
import CreateDestination from './pages/CreateDestination';
import EditDestination from './pages/EditDestination';
import DestinationDetails from './pages/DestinationDetails';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/admin" replace />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/create" element={<CreateDestination />} />
          <Route path="/admin/edit/:id" element={<EditDestination />} />
          <Route path="/admin/destination/:id" element={<DestinationDetails />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;