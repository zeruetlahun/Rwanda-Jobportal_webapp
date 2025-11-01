import React, { useState } from 'react';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { emailService } from '../services/emailService';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, sending, sent, error
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      await emailService.sendPasswordReset(email);
      setStatus('sent');
      setMessage('Password reset instructions have been sent to your email.');
    } catch (error) {
      setStatus('error');
      setMessage(error.response?.data || 'Failed to send reset email. Please try again.');
    }
  };

  return (
    <Container className="my-5">
      <div className="login-container">
        <Card>
          <Card.Body>
            <h2 className="text-center mb-4">Reset Your Password</h2>
            
            {status === 'sent' ? (
              <div className="text-center">
                <div className="text-success mb-3">
                  <i className="bi bi-envelope-check-fill" style={{ fontSize: '3rem' }}></i>
                </div>
                <Alert variant="success">
                  {message}
                </Alert>
                <p className="text-muted">
                  Check your email for instructions to reset your password.
                </p>
                <Link to="/login" className="btn btn-primary">
                  Back to Login
                </Link>
              </div>
            ) : (
              <>
                <p className="text-muted text-center mb-4">
                  Enter your email address and we'll send you instructions to reset your password.
                </p>

                {message && (
                  <Alert variant={status === 'error' ? 'danger' : 'info'}>
                    {message}
                  </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Email Address</Form.Label>
                    <Form.Control
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="Enter your email"
                    />
                  </Form.Group>

                  <Button
                    variant="primary"
                    type="submit"
                    className="w-100"
                    disabled={status === 'sending'}
                  >
                    {status === 'sending' ? 'Sending...' : 'Send Reset Instructions'}
                  </Button>
                </Form>

                <div className="text-center mt-3">
                  <Link to="/login" className="text-decoration-none">
                    Back to Login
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

export default ForgotPassword;