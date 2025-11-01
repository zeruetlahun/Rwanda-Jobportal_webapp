import React, { useState, useEffect } from 'react';
import { Form, Button, Alert, Card, Row, Col } from 'react-bootstrap';
import { employersAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const EmployerProfileForm = ({ onSuccess, initialData }) => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    companyName: '',
    description: '',
    website: '',
    industry: '',
    phone: '',
    address: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        companyName: initialData.companyName || '',
        description: initialData.description || '',
        website: initialData.website || '',
        industry: initialData.industry || '',
        phone: initialData.phone || '',
        address: initialData.address || ''
      });
      setIsEdit(true);
    }
  }, [initialData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const employerData = {
        ...formData,
        user: { id: user.id },
        verified: initialData?.verified || false
      };

      let response;
      if (isEdit) {
        response = await employersAPI.update(initialData.id, employerData);
      } else {
        response = await employersAPI.create(employerData);
      }

      if (response.data) {
        onSuccess?.(response.data);
      }
    } catch (error) {
      console.error('Error saving employer profile:', error);
      setError('Failed to save profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <Card className="dashboard-card">
      <Card.Body>
        <h4>{isEdit ? 'Edit Company Profile' : 'Complete Company Profile'}</h4>
        <p className="text-muted mb-4">
          {isEdit 
            ? 'Update your company information to attract the best talent.'
            : 'Complete your company profile to start posting jobs and finding qualified candidates.'
          }
        </p>

        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Company Name *</Form.Label>
                <Form.Control
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  required
                  placeholder="Enter your company name"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Industry *</Form.Label>
                <Form.Control
                  type="text"
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                  required
                  placeholder="e.g., Technology, Healthcare, Finance"
                />
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label>Company Description *</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              placeholder="Describe your company culture, mission, and what makes you a great place to work..."
            />
            <Form.Text className="text-muted">
              This helps job seekers understand your company values and work environment.
            </Form.Text>
          </Form.Group>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Website</Form.Label>
                <Form.Control
                  type="url"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  placeholder="https://example.com"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Phone</Form.Label>
                <Form.Control
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Company phone number"
                />
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-4">
            <Form.Label>Company Address</Form.Label>
            <Form.Control
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter your company address"
            />
          </Form.Group>

          <div className="d-flex gap-2">
            <Button 
              variant="primary" 
              type="submit" 
              disabled={loading}
            >
              {loading ? 'Saving...' : (isEdit ? 'Update Profile' : 'Complete Profile')}
            </Button>
            {onSuccess && (
              <Button 
                variant="outline-secondary" 
                onClick={() => onSuccess(null)}
              >
                Cancel
              </Button>
            )}
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default EmployerProfileForm;