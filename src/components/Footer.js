import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto py-3" style={{backgroundColor: '#f8f9fa'}}>
      <Container>
        <Row className="g-3">
          <Col lg={4} md={6} className="mb-3 mb-md-0">
            <div className="footer-brand">
              <h5 className="fw-bold mb-1" style={{color: '#2d3748', fontSize: '1.1rem'}}>Rwanda JobPortal</h5>
              <p className="mb-1" style={{color: '#4a5568', opacity: 0.9, fontSize: '0.9rem'}}>
                Official career platform of Rwanda. 
                Connecting Job-seekers with premier employers.
              </p>
              <div className="university-info border-start ps-2 mt-1" style={{borderColor: '#cbd5e0'}}>
                <small style={{color: '#718096', opacity: 0.8, fontSize: '0.8rem'}}>
                  <i className="bi bi-geo-alt me-1"></i>
                  Rwanda - Land of a Thousand Hills
                </small>
              </div>
            </div>
          </Col>
          
          <Col lg={2} md={3} className="mb-3 mb-md-0">
            <h6 className="text-uppercase fw-semibold mb-2" style={{color: '#2d3748', fontSize: '0.85rem'}}>For Job Seekers</h6>
            <ul className="list-unstyled">
              <li className="mb-1">
                <a href="/jobs" className="text-decoration-none footer-link" style={{color: '#4a5568', fontSize: '0.875rem'}}>
                  Browse Jobs
                </a>
              </li>
              <li className="mb-1">
                <a href="/internships" className="text-decoration-none footer-link" style={{color: '#4a5568', fontSize: '0.875rem'}}>
                  Internships
                </a>
              </li>
              <li className="mb-1">
                <a href="/career-advice" className="text-decoration-none footer-link" style={{color: '#4a5568', fontSize: '0.875rem'}}>
                  Career Advice
                </a>
              </li>
              <li className="mb-1">
                <a href="https://www.jobseeker.com/" className="text-decoration-none footer-link" style={{color: '#4a5568', fontSize: '0.875rem'}}>
                  Resume Builder
                </a>
              </li>
            </ul>
          </Col>
          
          <Col lg={2} md={3} className="mb-3 mb-md-0">
            <h6 className="text-uppercase fw-semibold mb-2" style={{color: '#2d3748', fontSize: '0.85rem'}}>For Employers</h6>
            <ul className="list-unstyled">
              <li className="mb-1">
                <a href="/post-job" className="text-decoration-none footer-link" style={{color: '#4a5568', fontSize: '0.875rem'}}>
                  Post a Job
                </a>
              </li>
              <li className="mb-1">
                <a href="/campus-recruitment" className="text-decoration-none footer-link" style={{color: '#4a5568', fontSize: '0.875rem'}}>
                  Job Recruitment
                </a>
              </li>
              <li className="mb-1">
                <a href="/employerDashboard" className="text-decoration-none footer-link" style={{color: '#4a5568', fontSize: '0.875rem'}}>
                  Employer Dashboard
                </a>
              </li>
            </ul>
          </Col>
          
          <Col lg={2} md={6} className="mb-3 mb-md-0">
            <h6 className="text-uppercase fw-semibold mb-2" style={{color: '#2d3748', fontSize: '0.85rem'}}>About Rwanda</h6>
            <ul className="list-unstyled">
              <li className="mb-1">
                <a href="/about" className="text-decoration-none footer-link" style={{color: '#4a5568', fontSize: '0.875rem'}}>
                  About Rwanda
                </a>
              </li>
              <li className="mb-1">
                <a href="/career-services" className="text-decoration-none footer-link" style={{color: '#4a5568', fontSize: '0.875rem'}}>
                  Career Services
                </a>
              </li>
              <li className="mb-1">
                <a href="/contact" className="text-decoration-none footer-link" style={{color: '#4a5568', fontSize: '0.875rem'}}>
                  Contact Us
                </a>
              </li>
            </ul>
          </Col>
          
          <Col lg={2} md={6}>
            <h6 className="text-uppercase fw-semibold mb-2" style={{color: '#2d3748', fontSize: '0.85rem'}}>Support</h6>
            <ul className="list-unstyled">
              <li className="mb-1">
                <a href="/help" className="text-decoration-none footer-link" style={{color: '#4a5568', fontSize: '0.875rem'}}>
                  Help Center
                </a>
              </li>
              <li className="mb-1">
                <a href="/privacy" className="text-decoration-none footer-link" style={{color: '#4a5568', fontSize: '0.875rem'}}>
                  Privacy Policy
                </a>
              </li>
              <li className="mb-1">
                <a href="/terms" className="text-decoration-none footer-link" style={{color: '#4a5568', fontSize: '0.875rem'}}>
                  Terms of Service
                </a>
              </li>
              <li className="mb-1">
                <a href="/faq" className="text-decoration-none footer-link" style={{color: '#4a5568', fontSize: '0.875rem'}}>
                  FAQ
                </a>
              </li>
            </ul>
          </Col>
        </Row>
        
        <hr className="my-3" style={{borderColor: '#e2e8f0'}} />
        
        <Row className="align-items-center">
          <Col md={6} className="text-center text-md-start mb-2 mb-md-0">
            <p className="mb-0" style={{color: '#718096', opacity: 0.8, fontSize: '0.875rem'}}>
              &copy; {currentYear} Rwanda JobPortal. All rights reserved.
            </p>
          </Col>
          <Col md={6} className="text-center text-md-end">
            <div className="social-links">
              <a href="#" className="footer-link me-3" style={{color: '#4a5568', fontSize: '1rem'}} aria-label="Website">
                <i className="bi bi-globe"></i>
              </a>
              <a href="#" className="footer-link me-3" style={{color: '#4a5568', fontSize: '1rem'}} aria-label="LinkedIn">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="#" className="footer-link me-3" style={{color: '#4a5568', fontSize: '1rem'}} aria-label="Facebook">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="footer-link" style={{color: '#4a5568', fontSize: '1rem'}} aria-label="Twitter">
                <i className="bi bi-twitter"></i>
              </a>
            </div>
          </Col>
        </Row>
        
        <Row>
          <Col className="text-center mt-2">
            <small style={{color: '#718096', opacity: 0.7, fontSize: '0.8rem'}}>
              Empowering Rwandan job seekers for successful careers
            </small>
          </Col>
        </Row>
      </Container>
      
      <style jsx>{`
        .footer-link:hover {
          color: #2d3748 !important;
          transition: color 0.3s ease;
        }
      `}</style>
    </footer>
  );
};

export default Footer;