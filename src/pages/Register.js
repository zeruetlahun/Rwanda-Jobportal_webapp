import React, { useState } from 'react';
import { Container, Form, Button, Alert, Card, Row, Col } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';

const Register = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'JOB_SEEKER',
    // Job Seeker fields
    fullName: '',
    phone: '',
    address: '',
    summary: '',
    skills: '',
    // Employer fields
    companyName: '',
    description: '',
    website: '',
    industry: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // First register the user
      const userData = {
        email: formData.email,
        password: formData.password,
        role: formData.role
      };

      const response = await authAPI.register(userData);
      const { token, user } = response.data;
      
      login(user, token);
      navigate('/');
    } catch (error) {
      setError(error.response?.data || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <div className="login-container">
        <Card>
          <Card.Body>
            <h2 className="text-center mb-4">Create Account</h2>
            {error && <Alert variant="danger">{error}</Alert>}
            
            <Form onSubmit={handleSubmit}>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Email</Form.Label>
                    <Form.Control
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="Enter your email"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      placeholder="Enter your password"
                    />
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label>Account Type</Form.Label>
                <Form.Select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  required
                >
                  <option value="JOB_SEEKER">Job Seeker</option>
                  <option value="EMPLOYER">Employer</option>
                </Form.Select>
              </Form.Group>

              {formData.role === 'JOB_SEEKER' && (
                <>
                  <Form.Group className="mb-3">
                    <Form.Label>Full Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                    />
                  </Form.Group>

                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Phone</Form.Label>
                        <Form.Control
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Enter your phone number"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Address</Form.Label>
                        <Form.Control
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleChange}
                          placeholder="Enter your address"
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-3">
                    <Form.Label>Professional Summary</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      name="summary"
                      value={formData.summary}
                      onChange={handleChange}
                      placeholder="Brief description of your professional background"
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Skills</Form.Label>
                    <Form.Control
                      type="text"
                      name="skills"
                      value={formData.skills}
                      onChange={handleChange}
                      placeholder="List your skills (comma separated)"
                    />
                  </Form.Group>
                </>
              )}

              {formData.role === 'EMPLOYER' && (
                <>
                  <Form.Group className="mb-3">
                    <Form.Label>Company Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      required
                      placeholder="Enter company name"
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>Company Description</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Describe your company"
                    />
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
                          placeholder="Company website URL"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Industry</Form.Label>
                        <Form.Control
                          type="text"
                          name="industry"
                          value={formData.industry}
                          onChange={handleChange}
                          placeholder="Company industry"
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                </>
              )}

              <Button
                variant="primary"
                type="submit"
                className="w-100"
                disabled={loading}
              >
                {loading ? 'Creating Account...' : 'Register'}
              </Button>
            </Form>

            <div className="text-center mt-3">
              <p>
                Already have an account?{' '}
                <Link to="/login">Login here</Link>
              </p>
            </div>
          </Card.Body>
        </Card>
      </div>
    </Container>
  );
};

export default Register;


// import React, { useState } from 'react';
// import { Container, Form, Button, Alert, Card, Row, Col } from 'react-bootstrap';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import { authAPI } from '../services/api';

// const Register = () => {
//   const [formData, setFormData] = useState({
//     userName: '',
//     password: '',
//     confirmPassword: '',
//     role: 'JOB_SEEKER',
//     // Job Seeker fields
//     fullName: '',
//     phone: '',
//     address: '',
//     summary: '',
//     skills: '',
//     // Employer fields
//     companyName: '',
//     description: '',
//     website: '',
//     industry: ''
//   });
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [validated, setValidated] = useState(false);
//   const [passwordMatch, setPasswordMatch] = useState(true);
  
//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]: value
//     });

//     // Check password match in real-time
//     if (name === 'password' || name === 'confirmPassword') {
//       if (formData.password && formData.confirmPassword) {
//         setPasswordMatch(formData.password === formData.confirmPassword);
//       }
//     }

//     if (error) setError('');
//   };

//   const handleSubmit = async (e) => {
//     const form = e.currentTarget;
//     e.preventDefault();
    
//     if (form.checkValidity() === false) {
//       e.stopPropagation();
//       setValidated(true);
//       return;
//     }

//     // Validate passwords match
//     if (formData.password !== formData.confirmPassword) {
//       setError('Passwords do not match');
//       setPasswordMatch(false);
//       setValidated(true);
//       return;
//     }

//     // Validate password length
//     if (formData.password.length < 6) {
//       setError('Password must be at least 6 characters long');
//       setValidated(true);
//       return;
//     }

//     setLoading(true);
//     setError('');
//     setValidated(true);

//     try {
//       // Prepare user data for registration
//       const userData = {
//         userName: formData.userName,
//         password: formData.password,
//         role: formData.role
//       };

//       // Add role-specific data
//       if (formData.role === 'JOB_SEEKER') {
//         userData.fullName = formData.fullName;
//         userData.phone = formData.phone;
//         userData.address = formData.address;
//         userData.summary = formData.summary;
//         userData.skills = formData.skills;
//       } else if (formData.role === 'EMPLOYER') {
//         userData.companyName = formData.companyName;
//         userData.description = formData.description;
//         userData.website = formData.website;
//         userData.industry = formData.industry;
//       }

//       const response = await authAPI.register(userData);
//       const { token, user } = response.data;
      
//       login(user, token);
//       navigate('/dashboard');
//     } catch (error) {
//       setError(error.response?.data?.message || 'Registration failed. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Container fluid className="auth-container">
//       <Row className="justify-content-center align-items-center min-vh-100">
//         <Col xs={12} sm={10} md={8} lg={6} xl={5}>
//           {/* Header Section */}
//           <div className="text-center mb-4">
//             <Link to="/" className="text-decoration-none">
//               <div className="brand-content mb-3">
//                 <div className="rwanda-flag-icon">
//                   <div className="flag-blue"></div>
//                   <div className="flag-yellow">
//                     <div className="sun"></div>
//                   </div>
//                   <div className="flag-green"></div>
//                 </div>
//                 <h3 className="brand-text">
//                   <strong>Rwanda</strong>JobPortal
//                 </h3>
//               </div>
//             </Link>
//             <p className="text-muted">Join Rwanda's premier job platform</p>
//           </div>

//           <Card className="auth-card">
//             <Card.Body className="p-4 p-md-5">
//               <div className="text-center mb-4">
//                 <h4 className="fw-bold text-dark">Create Your Account</h4>
//                 <p className="text-muted mb-0">Start your professional journey with us</p>
//               </div>
              
//               {error && (
//                 <Alert 
//                   variant="danger" 
//                   className="d-flex align-items-center alert-message"
//                   dismissible
//                   onClose={() => setError('')}
//                 >
//                   <i className="bi bi-exclamation-triangle-fill me-2"></i>
//                   {error}
//                 </Alert>
//               )}

//               <Form noValidate validated={validated} onSubmit={handleSubmit}>
//                 <Row>
//                   <Col md={6}>
//                     <Form.Group className="mb-3">
//                       <Form.Label className="form-label">
//                         Username <span className="text-danger">*</span>
//                       </Form.Label>
//                       <Form.Control
//                         type="text"
//                         name="userName"
//                         value={formData.userName}
//                         onChange={handleChange}
//                         required
//                         placeholder="Choose a username"
//                         className="form-control-custom"
//                       />
//                       <Form.Control.Feedback type="invalid">
//                         Please choose a username.
//                       </Form.Control.Feedback>
//                     </Form.Group>
//                   </Col>
//                   <Col md={6}>
//                     <Form.Group className="mb-3">
//                       <Form.Label className="form-label">
//                         Account Type <span className="text-danger">*</span>
//                       </Form.Label>
//                       <Form.Select
//                         name="role"
//                         value={formData.role}
//                         onChange={handleChange}
//                         required
//                         className="form-control-custom"
//                       >
//                         <option value="JOB_SEEKER">Job Seeker</option>
//                         <option value="EMPLOYER">Employer</option>
//                       </Form.Select>
//                     </Form.Group>
//                   </Col>
//                 </Row>

//                 <Row>
//                   <Col md={6}>
//                     <Form.Group className="mb-3">
//                       <Form.Label className="form-label">
//                         Password <span className="text-danger">*</span>
//                       </Form.Label>
//                       <Form.Control
//                         type="password"
//                         name="password"
//                         value={formData.password}
//                         onChange={handleChange}
//                         required
//                         minLength={6}
//                         placeholder="Create password"
//                         className="form-control-custom"
//                         isInvalid={validated && formData.password.length > 0 && formData.password.length < 6}
//                       />
//                       <Form.Control.Feedback type="invalid">
//                         Password must be at least 6 characters.
//                       </Form.Control.Feedback>
//                     </Form.Group>
//                   </Col>
//                   <Col md={6}>
//                     <Form.Group className="mb-3">
//                       <Form.Label className="form-label">
//                         Confirm Password <span className="text-danger">*</span>
//                       </Form.Label>
//                       <Form.Control
//                         type="password"
//                         name="confirmPassword"
//                         value={formData.confirmPassword}
//                         onChange={handleChange}
//                         required
//                         placeholder="Confirm password"
//                         className="form-control-custom"
//                         isInvalid={validated && !passwordMatch && formData.confirmPassword.length > 0}
//                       />
//                       <Form.Control.Feedback type="invalid">
//                         {!passwordMatch ? 'Passwords do not match' : 'Please confirm your password.'}
//                       </Form.Control.Feedback>
//                       {passwordMatch && formData.password && formData.confirmPassword && (
//                         <Form.Text className="text-success">
//                           <i className="bi bi-check-circle-fill me-1"></i>
//                           Passwords match
//                         </Form.Text>
//                       )}
//                     </Form.Group>
//                   </Col>
//                 </Row>

//                 {/* Job Seeker Fields */}
//                 {formData.role === 'JOB_SEEKER' && (
//                   <>
//                     <Form.Group className="mb-3">
//                       <Form.Label className="form-label">Full Name</Form.Label>
//                       <Form.Control
//                         type="text"
//                         name="fullName"
//                         value={formData.fullName}
//                         onChange={handleChange}
//                         placeholder="Enter your full name"
//                         className="form-control-custom"
//                       />
//                     </Form.Group>

//                     <Row>
//                       <Col md={6}>
//                         <Form.Group className="mb-3">
//                           <Form.Label className="form-label">Phone Number</Form.Label>
//                           <Form.Control
//                             type="tel"
//                             name="phone"
//                             value={formData.phone}
//                             onChange={handleChange}
//                             placeholder="Enter your phone number"
//                             className="form-control-custom"
//                           />
//                         </Form.Group>
//                       </Col>
//                       <Col md={6}>
//                         <Form.Group className="mb-3">
//                           <Form.Label className="form-label">Address</Form.Label>
//                           <Form.Control
//                             type="text"
//                             name="address"
//                             value={formData.address}
//                             onChange={handleChange}
//                             placeholder="Enter your address"
//                             className="form-control-custom"
//                           />
//                         </Form.Group>
//                       </Col>
//                     </Row>

//                     <Form.Group className="mb-3">
//                       <Form.Label className="form-label">Professional Summary</Form.Label>
//                       <Form.Control
//                         as="textarea"
//                         rows={3}
//                         name="summary"
//                         value={formData.summary}
//                         onChange={handleChange}
//                         placeholder="Brief description of your professional background"
//                         className="form-control-custom"
//                       />
//                     </Form.Group>

//                     <Form.Group className="mb-4">
//                       <Form.Label className="form-label">Skills</Form.Label>
//                       <Form.Control
//                         type="text"
//                         name="skills"
//                         value={formData.skills}
//                         onChange={handleChange}
//                         placeholder="List your skills (comma separated)"
//                         className="form-control-custom"
//                       />
//                       <Form.Text className="text-muted">
//                         Separate multiple skills with commas (e.g., JavaScript, React, Node.js)
//                       </Form.Text>
//                     </Form.Group>
//                   </>
//                 )}

//                 {/* Employer Fields */}
//                 {formData.role === 'EMPLOYER' && (
//                   <>
//                     <Form.Group className="mb-3">
//                       <Form.Label className="form-label">
//                         Company Name <span className="text-danger">*</span>
//                       </Form.Label>
//                       <Form.Control
//                         type="text"
//                         name="companyName"
//                         value={formData.companyName}
//                         onChange={handleChange}
//                         required
//                         placeholder="Enter company name"
//                         className="form-control-custom"
//                       />
//                     </Form.Group>

//                     <Form.Group className="mb-3">
//                       <Form.Label className="form-label">Company Description</Form.Label>
//                       <Form.Control
//                         as="textarea"
//                         rows={3}
//                         name="description"
//                         value={formData.description}
//                         onChange={handleChange}
//                         placeholder="Describe your company"
//                         className="form-control-custom"
//                       />
//                     </Form.Group>

//                     <Row>
//                       <Col md={6}>
//                         <Form.Group className="mb-3">
//                           <Form.Label className="form-label">Website</Form.Label>
//                           <Form.Control
//                             type="url"
//                             name="website"
//                             value={formData.website}
//                             onChange={handleChange}
//                             placeholder="Company website URL"
//                             className="form-control-custom"
//                           />
//                         </Form.Group>
//                       </Col>
//                       <Col md={6}>
//                         <Form.Group className="mb-4">
//                           <Form.Label className="form-label">Industry</Form.Label>
//                           <Form.Control
//                             type="text"
//                             name="industry"
//                             value={formData.industry}
//                             onChange={handleChange}
//                             placeholder="Company industry"
//                             className="form-control-custom"
//                           />
//                         </Form.Group>
//                       </Col>
//                     </Row>
//                   </>
//                 )}

//                 <Button
//                   variant="primary"
//                   type="submit"
//                   className="w-100 auth-button"
//                   disabled={loading}
//                 >
//                   {loading ? (
//                     <>
//                       <span className="spinner-border spinner-border-sm me-2" role="status"></span>
//                       Creating Account...
//                     </>
//                   ) : (
//                     <>
//                       <i className="bi bi-person-plus me-2"></i>
//                       Create Account
//                     </>
//                   )}
//                 </Button>
//               </Form>

//               <div className="text-center mt-4">
//                 <p className="text-muted mb-0">
//                   Already have an account?{' '}
//                   <Link to="/login" className="auth-link">
//                     Sign in here
//                   </Link>
//                 </p>
//               </div>
//             </Card.Body>
//           </Card>

//           {/* Footer */}
//           <div className="text-center mt-4">
//             <small className="text-muted">
//               By continuing, you agree to our{' '}
//               <Link to="/terms" className="auth-link-inline">Terms</Link>
//               {' '}and{' '}
//               <Link to="/privacy" className="auth-link-inline">Privacy Policy</Link>
//             </small>
//           </div>
//         </Col>
//       </Row>

//       <style jsx>{`
//         .auth-container {
//           background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
//           padding: 20px;
//         }
//         .min-vh-100 {
//           min-height: 100vh;
//         }
//         .auth-card {
//           border-radius: 12px;
//           border: 1px solid #e2e8f0;
//           box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
//         }
//         .form-label {
//           font-weight: 600;
//           color: #2d3748;
//           margin-bottom: 0.5rem;
//         }
//         .form-control-custom {
//           border-radius: 8px;
//           border: 1px solid #e2e8f0;
//           padding: 12px;
//           background: #fff;
//           transition: all 0.3s ease;
//         }
//         .form-control-custom:focus, .form-select:focus {
//           box-shadow: 0 0 0 3px rgba(0, 99, 175, 0.1);
//           border-color: #0063af;
//           background: #fff;
//         }
//         .auth-button {
//           border-radius: 8px;
//           font-size: 1.1rem;
//           background: linear-gradient(135deg, #0063af, #004a87);
//           border: none;
//           padding: 12px;
//           font-weight: 600;
//           transition: all 0.3s ease;
//         }
//         .auth-button:hover:not(:disabled) {
//           background: linear-gradient(135deg, #004a87, #003366);
//           transform: translateY(-1px);
//           box-shadow: 0 5px 15px rgba(0, 99, 175, 0.3);
//         }
//         .auth-button:disabled {
//           opacity: 0.7;
//           cursor: not-allowed;
//           transform: none;
//         }
//         .auth-link {
//           color: #0063af;
//           text-decoration: none;
//           font-weight: 500;
//         }
//         .auth-link:hover {
//           color: #004a87;
//           text-decoration: underline;
//         }
//         .auth-link-inline {
//           color: #0063af;
//           text-decoration: none;
//         }
//         .auth-link-inline:hover {
//           color: #004a87;
//           text-decoration: underline;
//         }
//         .alert-message {
//           border-radius: 8px;
//           border: none;
//         }
//         .brand-content {
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           gap: 0.75rem;
//         }
//         .rwanda-flag-icon {
//           width: 40px;
//           height: 24px;
//           display: flex;
//           border-radius: 2px;
//           overflow: hidden;
//           box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
//         }
//         .flag-blue {
//           width: 33.3%;
//           background-color: #20603f;
//         }
//         .flag-yellow {
//           width: 33.3%;
//           background-color: #fad201;
//           position: relative;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//         }
//         .sun {
//           width: 12px;
//           height: 12px;
//           background-color: #0063af;
//           border-radius: 50%;
//         }
//         .flag-green {
//           width: 33.3%;
//           background-color: #00a8ff;
//         }
//         .brand-text {
//           background: linear-gradient(45deg, #0063af, #20603f);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           background-clip: text;
//           font-weight: 700;
//           margin: 0;
//           font-size: 1.8rem;
//         }
//       `}</style>
//     </Container>
//   );
// };

// export default Register;