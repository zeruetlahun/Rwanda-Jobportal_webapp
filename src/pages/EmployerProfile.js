import React, { useState, useEffect } from 'react';
import { Container, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { employersAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import EmployerProfileForm from '../components/EmployerProfileForm';
import ProtectedRoute from '../components/ProtectedRoute';

const EmployerProfile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchProfile();
  }, [user]);

  const fetchProfile = async () => {
    try {
      const response = await employersAPI.getByUserId(user.id);
      setProfile(response.data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleProfileSuccess = (updatedProfile) => {
    if (updatedProfile) {
      setProfile(updatedProfile);
      setMessage('Profile updated successfully!');
      setTimeout(() => {
        navigate('/employer/dashboard');
      }, 1500);
    } else {
      navigate('/employer/dashboard');
    }
  };

  if (loading) {
    return (
      <Container className="my-5">
        <div className="text-center">Loading...</div>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      {message && (
        <Alert variant="success" dismissible onClose={() => setMessage('')}>
          {message}
        </Alert>
      )}
      
      <EmployerProfileForm 
        initialData={profile}
        onSuccess={handleProfileSuccess}
      />
    </Container>
  );
};

const ProtectedEmployerProfile = () => (
  <ProtectedRoute requiredRole="EMPLOYER">
    <EmployerProfile />
  </ProtectedRoute>
);

export default ProtectedEmployerProfile;