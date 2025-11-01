import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section text-center">
        <Container>
          <Row>
            <Col>
              <h1 className="display-4 fw-bold mb-4">
                Find Your Dream Job Today
              </h1>
              <p className="lead mb-4">
                Connect with top employers and discover opportunities that match your skills and aspirations.
              </p>
              <Button
                variant="light"
                size="lg"
                className="me-3"
                onClick={() => navigate('/jobs')}
              >
                Browse Jobs
              </Button>
              {!isAuthenticated && (
                <Button
                  variant="outline-light"
                  size="lg"
                  onClick={() => navigate('/register')}
                >
                  Get Started
                </Button>
              )}
            </Col>
          </Row>
        </Container>
      </section>

      {/* Features Section */}
      <Container className="my-5">
        <Row className="text-center mb-5">
          <Col>
            <h2>Why Choose Our Job Portal?</h2>
            <p className="lead text-muted">
              We provide the best platform for job seekers and employers to connect with Job seekers
            </p>
          </Col>
        </Row>
        <Row>
          <Col md={4} className="mb-4">
            <Card className="h-100 border-0 text-center">
              <Card.Body>
                <div className="feature-icon">
                  <i className="bi bi-search text-primary" style={{ fontSize: '24px' }}></i>
                </div>
                <Card.Title>Easy Job Search</Card.Title>
                <Card.Text>
                  Find jobs that match your skills and preferences with our advanced search.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 border-0 text-center">
              <Card.Body>
                <div className="feature-icon">
                  <i className="bi bi-building text-primary" style={{ fontSize: '24px' }}></i>
                </div>
                <Card.Title>Top Employers</Card.Title>
                <Card.Text>
                  Connect with verified employers and reputable companies.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4} className="mb-4">
            <Card className="h-100 border-0 text-center">
              <Card.Body>
                <div className="feature-icon">
                  <i className="bi bi-clock text-primary" style={{ fontSize: '24px' }}></i>
                </div>
                <Card.Title>Quick Applications</Card.Title>
                <Card.Text>
                  Apply to multiple jobs quickly with your saved profile.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Home;