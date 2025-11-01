import React, { useState, useEffect } from 'react';
import { Container, Card, Alert, Button, Spinner } from 'react-bootstrap';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { emailService } from '../services/emailService';
import { useAuth } from '../context/AuthContext';

const VerifyEmail = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [status, setStatus] = useState('verifying');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (token) {
      verifyEmail(token);
    }
  }, [token]);

  const verifyEmail = async (verificationToken) => {
    try {
      setStatus('verifying');
      await emailService.verifyEmail(verificationToken);
      setStatus('success');
      setMessage('Your email has been successfully verified!');
    } catch (error) {
      setStatus('error');
      setMessage(error.response?.data || 'Verification failed. The link may be invalid or expired.');
    }
  };

  const resendVerification = async () => {
    try {
      setStatus('sending');
      await emailService.resendVerification(user.email);
      setStatus('sent');
      setMessage('Verification email sent! Please check your inbox.');
    } catch (error) {
      setStatus('error');
      setMessage('Failed to send verification email. Please try again.');
    }
  };

  if (status === 'verifying') {
    return (
      <Container className="my-5">
        <div className="text-center">
          <Spinner animation="border" role="status" className="mb-3">
            <span className="visually-hidden">Verifying email...</span>
          </Spinner>
          <h4>Verifying your email...</h4>
          <p className="text-muted">Please wait while we verify your email address.</p>
        </div>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <div className="login-container">
        <Card>
          <Card.Body className="text-center">
            {status === 'success' ? (
              <>
                <div className="text-success mb-3">
                  <i className="bi bi-check-circle-fill" style={{ fontSize: '3rem' }}></i>
                </div>
                <h3>Email Verified!</h3>
                <p className="text-muted mb-4">{message}</p>
                <Button 
                  variant="primary" 
                  onClick={() => navigate('/')}
                  className="me-2"
                >
                  Go to Dashboard
                </Button>
                <Button 
                  variant="outline-primary" 
                  onClick={() => navigate('/jobs')}
                >
                  Browse Jobs
                </Button>
              </>
            ) : (
              <>
                <div className="text-danger mb-3">
                  <i className="bi bi-exclamation-circle-fill" style={{ fontSize: '3rem' }}></i>
                </div>
                <h3>Verification Failed</h3>
                <Alert variant="danger" className="mb-4">
                  {message}
                </Alert>
                
                {user && (
                  <div className="mb-3">
                    <p>Need a new verification email?</p>
                    <Button 
                      variant="primary" 
                      onClick={resendVerification}
                      disabled={status === 'sending'}
                    >
                      {status === 'sending' ? 'Sending...' : 'Resend Verification Email'}
                    </Button>
                  </div>
                )}
                
                <div className="mt-3">
                  <Link to="/" className="text-decoration-none">
                    Return to Homepage
                  </Link>
                </div>
              </>
            )}
          </Card.Body>
        </Card>
      </div>
    </Container>
  );
};

export default VerifyEmail;