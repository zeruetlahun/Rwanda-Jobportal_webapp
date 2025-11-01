import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Badge, Form, InputGroup, Button } from 'react-bootstrap';
import { employersAPI } from '../services/api';

const Employers = () => {
  const [employers, setEmployers] = useState([]);
  const [filteredEmployers, setFilteredEmployers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEmployers();
  }, []);

  useEffect(() => {
    const filtered = employers.filter(employer =>
      employer.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employer.industry?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employer.description?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredEmployers(filtered);
  }, [searchTerm, employers]);

  const fetchEmployers = async () => {
    try {
      setLoading(true);
      const response = await employersAPI.getVerified();
      setEmployers(response.data);
      setFilteredEmployers(response.data);
    } catch (error) {
      setError('Failed to load employers');
      console.error('Error fetching employers:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container className="my-5">
        <div className="text-center">Loading employers...</div>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <Row className="mb-4">
        <Col>
          <h1>Verified Employers</h1>
          <p className="text-muted">
            Connect with trusted companies and organizations
          </p>
        </Col>
      </Row>

      <Row className="mb-4">
        <Col md={8}>
          <InputGroup>
            <Form.Control
              type="text"
              placeholder="Search employers by name, industry, or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Button variant="primary">
              Search
            </Button>
          </InputGroup>
        </Col>
        <Col md={4}>
          <Form.Select>
            <option>All Industries</option>
            <option>Technology</option>
            <option>Healthcare</option>
            <option>Finance</option>
            <option>Education</option>
            <option>Manufacturing</option>
          </Form.Select>
        </Col>
      </Row>

      {error && (
        <Row>
          <Col>
            <div className="alert alert-danger">{error}</div>
          </Col>
        </Row>
      )}

      <Row>
        {filteredEmployers.length === 0 ? (
          <Col>
            <div className="text-center py-5">
              <h4>No employers found</h4>
              <p className="text-muted">
                {searchTerm ? 'Try adjusting your search criteria' : 'No verified employers available'}
              </p>
            </div>
          </Col>
        ) : (
          filteredEmployers.map(employer => (
            <Col key={employer.id} lg={4} md={6} className="mb-4">
              <Card className="h-100 employer-card">
                <Card.Body className="d-flex flex-column">
                  <div className="text-center mb-3">
                    <div 
                      className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center"
                      style={{ width: '60px', height: '60px', fontSize: '24px' }}
                    >
                      {employer.companyName.charAt(0).toUpperCase()}
                    </div>
                  </div>
                  
                  <Card.Title className="text-center h5">
                    {employer.companyName}
                  </Card.Title>
                  
                  {employer.industry && (
                    <div className="text-center mb-2">
                      <Badge bg="secondary">{employer.industry}</Badge>
                    </div>
                  )}

                  {employer.description && (
                    <Card.Text className="flex-grow-1">
                      {employer.description.length > 120 
                        ? `${employer.description.substring(0, 120)}...`
                        : employer.description
                      }
                    </Card.Text>
                  )}

                  <div className="mt-auto">
                    {employer.website && (
                      <div className="mb-2">
                        <small>
                          <a 
                            href={employer.website} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-decoration-none"
                          >
                            Visit Website
                          </a>
                        </small>
                      </div>
                    )}
                    
                    <div className="d-flex justify-content-between align-items-center">
                      <small className="text-muted">
                        {employer.jobs?.length || 0} jobs posted
                      </small>
                      <Badge bg="success">Verified</Badge>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))
        )}
      </Row>
    </Container>
  );
};

export default Employers;