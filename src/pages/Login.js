// import React, { useState, useEffect } from 'react';
// import { Container, Form, Button, Alert, Card, Row, Col, Tab, Nav } from 'react-bootstrap';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import { authAPI } from '../services/api';

// const Auth = ({ defaultTab = 'login' }) => {
//   const [activeTab, setActiveTab] = useState(defaultTab);
//   const [loading, setLoading] = useState(false);
//   const [googleLoading, setGoogleLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [validated, setValidated] = useState(false);
//   const [passwordMatch, setPasswordMatch] = useState(true);

//   // Login Form State
//   const [loginData, setLoginData] = useState({
//     email: '',
//     password: ''
//   });

//   // Register Form State
//   const [registerData, setRegisterData] = useState({
//     email: '',
//     password: '',
//     confirmPassword: '',
//     role: 'JOB_SEEKER'
//   });

//   const { login } = useAuth();
//   const navigate = useNavigate();

//   // Initialize Google Sign-In
//   useEffect(() => {
//     // Load Google Sign-In script
//     const loadGoogleScript = () => {
//       if (window.google) return;

//       const script = document.createElement('script');
//       script.src = 'https://accounts.google.com/gsi/client';
//       script.async = true;
//       script.defer = true;
//       document.body.appendChild(script);
//     };

//     loadGoogleScript();
//   }, []);

//   // Check password match whenever password or confirmPassword changes
//   useEffect(() => {
//     if (registerData.password && registerData.confirmPassword) {
//       setPasswordMatch(registerData.password === registerData.confirmPassword);
//     } else {
//       setPasswordMatch(true);
//     }
//   }, [registerData.password, registerData.confirmPassword]);

//   const handleTabSelect = (tab) => {
//     setActiveTab(tab);
//     setError('');
//     setValidated(false);
//     setPasswordMatch(true);
//   };

//   // Google Sign-In Handler
//   const handleGoogleSignIn = async (credentialResponse) => {
//     setGoogleLoading(true);
//     setError('');

//     try {
//       // Send the Google credential to your backend
//       const response = await authAPI.googleAuth({
//         credential: credentialResponse.credential
//       });

//       const { token, user } = response.data;
//       login(user, token);
//       navigate('/dashboard');
//     } catch (error) {
//       setError(error.response?.data?.message || 'Google sign-in failed. Please try again.');
//     } finally {
//       setGoogleLoading(false);
//     }
//   };

//   // Initialize Google Sign-In button
//   useEffect(() => {
//     const initializeGoogleSignIn = () => {
//       if (window.google && window.google.accounts) {
//         window.google.accounts.id.initialize({
//           client_id: process.env.REACT_APP_GOOGLE_CLIENT_ID, // Your Google Client ID
//           callback: handleGoogleSignIn,
//           auto_select: false,
//           cancel_on_tap_outside: true,
//         });

//         // Render both buttons
//         window.google.accounts.id.renderButton(
//           document.getElementById('googleSignInButton'),
//           {
//             theme: 'outline',
//             size: 'large',
//             width: '100%',
//             text: 'continue_with',
//             shape: 'rectangular'
//           }
//         );

//         window.google.accounts.id.renderButton(
//           document.getElementById('googleSignUpButton'),
//           {
//             theme: 'outline',
//             size: 'large',
//             width: '100%',
//             text: 'continue_with',
//             shape: 'rectangular'
//           }
//         );
//       }
//     };

//     // Check if Google API is loaded
//     const checkGoogleAPI = setInterval(() => {
//       if (window.google) {
//         initializeGoogleSignIn();
//         clearInterval(checkGoogleAPI);
//       }
//     }, 100);

//     return () => clearInterval(checkGoogleAPI);
//   }, []);

//   // Manual Google Sign-In trigger (fallback)
//   const handleManualGoogleSignIn = () => {
//     if (window.google && window.google.accounts) {
//       window.google.accounts.id.prompt();
//     } else {
//       setError('Google Sign-In is not available. Please try again later.');
//     }
//   };

//   // Login Handlers
//   const handleLoginChange = (e) => {
//     setLoginData({
//       ...loginData,
//       [e.target.name]: e.target.value
//     });
//     if (error) setError('');
//   };

//   const handleLoginSubmit = async (e) => {
//     const form = e.currentTarget;
//     e.preventDefault();
    
//     if (form.checkValidity() === false) {
//       e.stopPropagation();
//       setValidated(true);
//       return;
//     }

//     setLoading(true);
//     setError('');
//     setValidated(true);

//     try {
//       const response = await authAPI.login(loginData);
//       const { token, user } = response.data;
      
//       login(user, token);
//       navigate('/dashboard');
//     } catch (error) {
//       setError(error.response?.data?.message || 'Login failed. Please check your credentials and try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Register Handlers
//   const handleRegisterChange = (e) => {
//     setRegisterData({
//       ...registerData,
//       [e.target.name]: e.target.value
//     });
//     if (error) setError('');
//   };

//   const handleRegisterSubmit = async (e) => {
//     const form = e.currentTarget;
//     e.preventDefault();
    
//     if (form.checkValidity() === false) {
//       e.stopPropagation();
//       setValidated(true);
//       return;
//     }

//     // Enhanced password validation
//     if (registerData.password.length < 6) {
//       setError('Password must be at least 6 characters long');
//       setValidated(true);
//       return;
//     }

//     if (registerData.password !== registerData.confirmPassword) {
//       setError('Passwords do not match');
//       setPasswordMatch(false);
//       setValidated(true);
//       return;
//     }

//     setLoading(true);
//     setError('');
//     setValidated(true);

//     try {
//       // Prepare user data for registration
//       const userData = {
//         email: registerData.email,
//         password: registerData.password,
//         role: registerData.role
//       };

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
//             <p className="text-muted">Your gateway to career opportunities in Rwanda</p>
//           </div>

//           <Card className="auth-card">
//             <Card.Body className="p-0">
//               {/* Tab Navigation */}
//               <div className="tab-navigation">
//                 <Nav variant="pills" className="justify-content-center" activeKey={activeTab} onSelect={handleTabSelect}>
//                   <Nav.Item>
//                     <Nav.Link eventKey="login" className="nav-tab">
//                       <i className="bi bi-box-arrow-in-right me-2"></i>
//                       Sign In
//                     </Nav.Link>
//                   </Nav.Item>
//                   <Nav.Item>
//                     <Nav.Link eventKey="register" className="nav-tab">
//                       <i className="bi bi-person-plus me-2"></i>
//                       Sign Up
//                     </Nav.Link>
//                   </Nav.Item>
//                 </Nav>
//               </div>

//               <div className="tab-content-wrapper">
//                 {/* Error Alert */}
//                 {error && (
//                   <Alert variant="danger" className="alert-message" dismissible onClose={() => setError('')}>
//                     <i className="bi bi-exclamation-triangle-fill me-2"></i>
//                     {error}
//                   </Alert>
//                 )}

//                 {/* Login Tab */}
//                 {activeTab === 'login' && (
//                   <div className="tab-pane active">
//                     <div className="text-center mb-4">
//                       <h4 className="fw-bold text-dark">Welcome back</h4>
//                       <p className="text-muted mb-0">Sign in to your account to continue</p>
//                     </div>

//                     {/* Google Sign-In Button */}
//                     <div className="mb-4">
//                       <div id="googleSignInButton"></div>
//                       {googleLoading && (
//                         <div className="text-center mt-2">
//                           <div className="spinner-border spinner-border-sm text-primary" role="status">
//                             <span className="visually-hidden">Signing in with Google...</span>
//                           </div>
//                           <span className="ms-2 text-muted">Signing in with Google...</span>
//                         </div>
//                       )}
//                     </div>

//                     <div className="divider mb-4">
//                       <span className="divider-text">or continue with email</span>
//                     </div>

//                     <Form noValidate validated={validated} onSubmit={handleLoginSubmit}>
//                       <Form.Group className="mb-3">
//                         <Form.Label className="form-label">
//                           Email Address <span className="text-danger">*</span>
//                         </Form.Label>
//                         <Form.Control
//                           type="email"
//                           name="email"
//                           value={loginData.email}
//                           onChange={handleLoginChange}
//                           required
//                           placeholder="Enter your email address"
//                           className="form-control-custom"
//                         />
//                         <Form.Control.Feedback type="invalid">
//                           Please provide a valid email address.
//                         </Form.Control.Feedback>
//                       </Form.Group>

//                       <Form.Group className="mb-4">
//                         <Form.Label className="form-label">
//                           Password <span className="text-danger">*</span>
//                         </Form.Label>
//                         <Form.Control
//                           type="password"
//                           name="password"
//                           value={loginData.password}
//                           onChange={handleLoginChange}
//                           required
//                           placeholder="Enter your password"
//                           minLength={6}
//                           className="form-control-custom"
//                         />
//                         <Form.Control.Feedback type="invalid">
//                           Password must be at least 6 characters long.
//                         </Form.Control.Feedback>
//                         <div className="text-end mt-2">
//                           <Link to="/forgot-password" className="auth-link">
//                             Forgot your password?
//                           </Link>
//                         </div>
//                       </Form.Group>

//                       <Button
//                         variant="primary"
//                         type="submit"
//                         className="auth-button w-100"
//                         disabled={loading}
//                       >
//                         {loading ? (
//                           <>
//                             <span className="spinner-border spinner-border-sm me-2" role="status"></span>
//                             Signing in...
//                           </>
//                         ) : (
//                           <>
//                             <i className="bi bi-box-arrow-in-right me-2"></i>
//                             Sign In
//                           </>
//                         )}
//                       </Button>
//                     </Form>

//                     <div className="text-center mt-4">
//                       <p className="text-muted mb-0">
//                         Don't have an account?{' '}
//                         <button
//                           type="button"
//                           className="auth-link-button"
//                           onClick={() => handleTabSelect('register')}
//                         >
//                           Create an account
//                         </button>
//                       </p>
//                     </div>
//                   </div>
//                 )}

//                 {/* Register Tab */}
//                 {activeTab === 'register' && (
//                   <div className="tab-pane active">
//                     <div className="text-center mb-4">
//                       <h4 className="fw-bold text-dark">Join us today</h4>
//                       <p className="text-muted mb-0">Create your account to get started</p>
//                     </div>

//                     {/* Google Sign-Up Button */}
//                     <div className="mb-4">
//                       <div id="googleSignUpButton"></div>
//                       {googleLoading && (
//                         <div className="text-center mt-2">
//                           <div className="spinner-border spinner-border-sm text-primary" role="status">
//                             <span className="visually-hidden">Signing up with Google...</span>
//                           </div>
//                           <span className="ms-2 text-muted">Signing up with Google...</span>
//                         </div>
//                       )}
//                     </div>

//                     <div className="divider mb-4">
//                       <span className="divider-text">or sign up with email</span>
//                     </div>

//                     <Form noValidate validated={validated} onSubmit={handleRegisterSubmit}>
//                       <Row>
//                         <Col md={6}>
//                           <Form.Group className="mb-3">
//                             <Form.Label className="form-label">
//                               Email Address <span className="text-danger">*</span>
//                             </Form.Label>
//                             <Form.Control
//                               type="email"
//                               name="email"
//                               value={registerData.email}
//                               onChange={handleRegisterChange}
//                               required
//                               placeholder="Enter your email"
//                               className="form-control-custom"
//                             />
//                             <Form.Control.Feedback type="invalid">
//                               Please provide a valid email address.
//                             </Form.Control.Feedback>
//                           </Form.Group>
//                         </Col>
//                         <Col md={6}>
//                           <Form.Group className="mb-3">
//                             <Form.Label className="form-label">
//                               Account Type <span className="text-danger">*</span>
//                             </Form.Label>
//                             <Form.Select
//                               name="role"
//                               value={registerData.role}
//                               onChange={handleRegisterChange}
//                               required
//                               className="form-control-custom"
//                             >
//                               <option value="JOB_SEEKER">Job Seeker</option>
//                               <option value="EMPLOYER">Employer</option>
//                             </Form.Select>
//                           </Form.Group>
//                         </Col>
//                       </Row>

//                       <Row>
//                         <Col md={6}>
//                           <Form.Group className="mb-3">
//                             <Form.Label className="form-label">
//                               Password <span className="text-danger">*</span>
//                             </Form.Label>
//                             <Form.Control
//                               type="password"
//                               name="password"
//                               value={registerData.password}
//                               onChange={handleRegisterChange}
//                               required
//                               minLength={6}
//                               placeholder="Create password"
//                               className="form-control-custom"
//                               isInvalid={validated && registerData.password.length > 0 && registerData.password.length < 6}
//                             />
//                             <Form.Control.Feedback type="invalid">
//                               Password must be at least 6 characters.
//                             </Form.Control.Feedback>
//                           </Form.Group>
//                         </Col>
//                         <Col md={6}>
//                           <Form.Group className="mb-3">
//                             <Form.Label className="form-label">
//                               Confirm Password <span className="text-danger">*</span>
//                             </Form.Label>
//                             <Form.Control
//                               type="password"
//                               name="confirmPassword"
//                               value={registerData.confirmPassword}
//                               onChange={handleRegisterChange}
//                               required
//                               placeholder="Confirm password"
//                               className="form-control-custom"
//                               isInvalid={validated && !passwordMatch && registerData.confirmPassword.length > 0}
//                             />
//                             <Form.Control.Feedback type="invalid">
//                               {!passwordMatch ? 'Passwords do not match' : 'Please confirm your password.'}
//                             </Form.Control.Feedback>
//                             {passwordMatch && registerData.password && registerData.confirmPassword && (
//                               <Form.Text className="text-success">
//                                 <i className="bi bi-check-circle-fill me-1"></i>
//                                 Passwords match
//                               </Form.Text>
//                             )}
//                           </Form.Group>
//                         </Col>
//                       </Row>

//                       <Button
//                         variant="primary"
//                         type="submit"
//                         className="auth-button w-100"
//                         disabled={loading}
//                       >
//                         {loading ? (
//                           <>
//                             <span className="spinner-border spinner-border-sm me-2" role="status"></span>
//                             Creating Account...
//                           </>
//                         ) : (
//                           <>
//                             <i className="bi bi-person-plus me-2"></i>
//                             Create Account
//                           </>
//                         )}
//                       </Button>
//                     </Form>

//                     <div className="text-center mt-4">
//                       <p className="text-muted mb-0">
//                         Already have an account?{' '}
//                         <button
//                           type="button"
//                           className="auth-link-button"
//                           onClick={() => handleTabSelect('login')}
//                         >
//                           Sign in here
//                         </button>
//                       </p>
//                     </div>
//                   </div>
//                 )}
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
//           overflow: hidden;
//         }
//         .tab-navigation {
//           border-bottom: 1px solid #e2e8f0;
//         }
//         .nav-tab {
//           padding: 16px 32px;
//           color: #6c757d;
//           border-radius: 0;
//           border: none;
//           background: transparent;
//           font-weight: 500;
//           transition: all 0.3s ease;
//         }
//         .nav-tab.active {
//           background: transparent !important;
//           color: #0063af !important;
//           border-bottom: 2px solid #0063af;
//           font-weight: 600;
//         }
//         .nav-tab:hover {
//           color: #0063af;
//           background: transparent;
//         }
//         .tab-content-wrapper {
//           padding: 2rem;
//         }
//         @media (max-width: 768px) {
//           .tab-content-wrapper {
//             padding: 1.5rem;
//           }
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
//           font-size: 0.9rem;
//         }
//         .auth-link:hover {
//           color: #004a87;
//           text-decoration: underline;
//         }
//         .auth-link-button {
//           color: #0063af;
//           background: none;
//           border: none;
//           font-weight: 500;
//           text-decoration: none;
//           cursor: pointer;
//           padding: 0;
//         }
//         .auth-link-button:hover {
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
//           margin-bottom: 1.5rem;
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
//         .tab-pane {
//           animation: fadeIn 0.3s ease-in;
//         }
//         .divider {
//           display: flex;
//           align-items: center;
//           text-align: center;
//           margin: 20px 0;
//         }
//         .divider::before,
//         .divider::after {
//           content: '';
//           flex: 1;
//           border-bottom: 1px solid #e2e8f0;
//         }
//         .divider-text {
//           padding: 0 15px;
//           color: #6c757d;
//           font-size: 0.9rem;
//           font-weight: 500;
//         }
//         @keyframes fadeIn {
//           from { opacity: 0; transform: translateY(10px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//       `}</style>
//     </Container>
//   );
// };

// export default Auth;


import React, { useState, useEffect } from 'react';
import { Container, Form, Button, Alert, Card, Row, Col, Tab, Nav } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';

const Auth = ({ defaultTab = 'login' }) => {
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');
  const [validated, setValidated] = useState(false);
  const [passwordMatch, setPasswordMatch] = useState(true);

  // Login Form State
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });

  // Register Form State
  const [registerData, setRegisterData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    role: 'JOB_SEEKER'
  });

  const { login } = useAuth();
  const navigate = useNavigate();

  // Initialize Google OAuth
  useEffect(() => {
    const initializeGoogleAuth = () => {
      if (window.google) {
        window.google.accounts.id.initialize({
          client_id: process.env.REACT_APP_GOOGLE_CLIENT_ID,
          callback: handleGoogleResponse,
          auto_select: false,
          cancel_on_tap_outside: true,
          context: 'signup'
        });

        // Render Google Sign-In button for registration
        window.google.accounts.id.renderButton(
          document.getElementById('googleSignUpButton'),
          {
            type: 'standard',
            theme: 'outline',
            size: 'large',
            text: 'signup_with',
            shape: 'rectangular',
            logo_alignment: 'left',
            width: '100%'
          }
        );

        // Also render for login if needed
        window.google.accounts.id.renderButton(
          document.getElementById('googleSignInButton'),
          {
            type: 'standard',
            theme: 'outline',
            size: 'large',
            text: 'signin_with',
            shape: 'rectangular',
            logo_alignment: 'left',
            width: '100%'
          }
        );
      }
    };

    // Load Google OAuth script
    const loadGoogleScript = () => {
      if (!window.google) {
        const script = document.createElement('script');
        script.src = 'https://accounts.google.com/gsi/client';
        script.async = true;
        script.defer = true;
        script.onload = initializeGoogleAuth;
        document.body.appendChild(script);
      } else {
        initializeGoogleAuth();
      }
    };

    loadGoogleScript();
  }, []);

  // Handle Google OAuth response
  const handleGoogleResponse = async (response) => {
    setGoogleLoading(true);
    setError('');

    try {
      // Send the Google credential to your backend
      const authResponse = await authAPI.googleAuth({
        credential: response.credential
      });

      const { token, user } = authResponse.data;
      login(user, token);
      navigate('/dashboard');
    } catch (error) {
      console.error('Google auth error:', error);
      setError(error.response?.data?.message || 'Authentication failed. Please try again.');
    } finally {
      setGoogleLoading(false);
    }
  };

  // Check password match
  useEffect(() => {
    if (registerData.password && registerData.confirmPassword) {
      setPasswordMatch(registerData.password === registerData.confirmPassword);
    } else {
      setPasswordMatch(true);
    }
  }, [registerData.password, registerData.confirmPassword]);

  const handleTabSelect = (tab) => {
    setActiveTab(tab);
    setError('');
    setValidated(false);
    setPasswordMatch(true);
  };

  // Login Handlers
  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
    if (error) setError('');
  };

  const handleLoginSubmit = async (e) => {
    const form = e.currentTarget;
    e.preventDefault();
    
    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    setLoading(true);
    setError('');
    setValidated(true);

    try {
      const response = await authAPI.login(loginData);
      const { token, user } = response.data;
      
      login(user, token);
      navigate('/dashboard');
    } catch (error) {
      setError(error.response?.data?.message || 'Login failed. Please check your credentials and try again.');
    } finally {
      setLoading(false);
    }
  };

  // Register Handlers
  const handleRegisterChange = (e) => {
    setRegisterData({
      ...registerData,
      [e.target.name]: e.target.value
    });
    if (error) setError('');
  };

  const handleRegisterSubmit = async (e) => {
    const form = e.currentTarget;
    e.preventDefault();
    
    if (form.checkValidity() === false) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    if (registerData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      setValidated(true);
      return;
    }

    if (registerData.password !== registerData.confirmPassword) {
      setError('Passwords do not match');
      setPasswordMatch(false);
      setValidated(true);
      return;
    }

    setLoading(true);
    setError('');
    setValidated(true);

    try {
      const userData = {
        email: registerData.email,
        password: registerData.password,
        role: registerData.role
      };

      const response = await authAPI.register(userData);
      const { token, user } = response.data;
      
      login(user, token);
      navigate('/dashboard');
    } catch (error) {
      setError(error.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container fluid className="auth-container">
      <Row className="justify-content-center align-items-center min-vh-100">
        <Col xs={12} sm={10} md={8} lg={6} xl={5}>
          {/* Header Section */}
          <div className="text-center mb-4">
            <Link to="/" className="text-decoration-none">
              <div className="brand-content mb-3">
                <div className="rwanda-flag-icon">
                  <div className="flag-blue"></div>
                  <div className="flag-yellow">
                    <div className="sun"></div>
                  </div>
                  <div className="flag-green"></div>
                </div>
                <h3 className="brand-text">
                  <strong>Rwanda</strong>JobPortal
                </h3>
              </div>
            </Link>
            <p className="text-muted">Your gateway to career opportunities in Rwanda</p>
          </div>

          <Card className="auth-card">
            <Card.Body className="p-0">
              {/* Tab Navigation */}
              <div className="tab-navigation">
                <Nav variant="pills" className="justify-content-center" activeKey={activeTab} onSelect={handleTabSelect}>
                  <Nav.Item>
                    <Nav.Link eventKey="login" className="nav-tab">
                      <i className="bi bi-box-arrow-in-right me-2"></i>
                      Sign In
                    </Nav.Link>
                  </Nav.Item>
                  <Nav.Item>
                    <Nav.Link eventKey="register" className="nav-tab">
                      <i className="bi bi-person-plus me-2"></i>
                      Sign Up
                    </Nav.Link>
                  </Nav.Item>
                </Nav>
              </div>

              <div className="tab-content-wrapper">
                {/* Error Alert */}
                {error && (
                  <Alert variant="danger" className="alert-message" dismissible onClose={() => setError('')}>
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    {error}
                  </Alert>
                )}

                {/* Login Tab */}
                {activeTab === 'login' && (
                  <div className="tab-pane active">
                    <div className="text-center mb-4">
                      <h4 className="fw-bold text-dark">Welcome back</h4>
                      <p className="text-muted mb-0">Sign in to your account to continue</p>
                    </div>

                    {/* Google Sign-In Button for Login */}
                    <div className="mb-4">
                      <div id="googleSignInButton"></div>
                      {googleLoading && (
                        <div className="text-center mt-2">
                          <div className="spinner-border spinner-border-sm text-primary" role="status">
                            <span className="visually-hidden">Signing in with Google...</span>
                          </div>
                          <span className="ms-2 text-muted">Signing in with Google...</span>
                        </div>
                      )}
                    </div>

                    <div className="divider mb-4">
                      <span className="divider-text">or continue with email</span>
                    </div>

                    <Form noValidate validated={validated} onSubmit={handleLoginSubmit}>
                      <Form.Group className="mb-3">
                        <Form.Label className="form-label">
                          Email Address <span className="text-danger">*</span>
                        </Form.Label>
                        <Form.Control
                          type="email"
                          name="email"
                          value={loginData.email}
                          onChange={handleLoginChange}
                          required
                          placeholder="Enter your email address"
                          className="form-control-custom"
                        />
                        <Form.Control.Feedback type="invalid">
                          Please provide a valid email address.
                        </Form.Control.Feedback>
                      </Form.Group>

                      <Form.Group className="mb-4">
                        <Form.Label className="form-label">
                          Password <span className="text-danger">*</span>
                        </Form.Label>
                        <Form.Control
                          type="password"
                          name="password"
                          value={loginData.password}
                          onChange={handleLoginChange}
                          required
                          placeholder="Enter your password"
                          minLength={6}
                          className="form-control-custom"
                        />
                        <Form.Control.Feedback type="invalid">
                          Password must be at least 6 characters long.
                        </Form.Control.Feedback>
                        <div className="text-end mt-2">
                          <Link to="/forgot-password" className="auth-link">
                            Forgot your password?
                          </Link>
                        </div>
                      </Form.Group>

                      <Button
                        variant="primary"
                        type="submit"
                        className="auth-button w-100"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                            Signing in...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-box-arrow-in-right me-2"></i>
                            Sign In
                          </>
                        )}
                      </Button>
                    </Form>

                    <div className="text-center mt-4">
                      <p className="text-muted mb-0">
                        Don't have an account?{' '}
                        <button
                          type="button"
                          className="auth-link-button"
                          onClick={() => handleTabSelect('register')}
                        >
                          Create an account
                        </button>
                      </p>
                    </div>
                  </div>
                )}

                {/* Register Tab */}
                {activeTab === 'register' && (
                  <div className="tab-pane active">
                    <div className="text-center mb-4">
                      <h4 className="fw-bold text-dark">Join us today</h4>
                      <p className="text-muted mb-0">Create your account to get started</p>
                    </div>

                    {/* Google Sign-Up Button */}
                    <div className="mb-4">
                      <div id="googleSignUpButton"></div>
                      {googleLoading && (
                        <div className="text-center mt-2">
                          <div className="spinner-border spinner-border-sm text-primary" role="status">
                            <span className="visually-hidden">Signing up with Google...</span>
                          </div>
                          <span className="ms-2 text-muted">Signing up with Google...</span>
                        </div>
                      )}
                    </div>

                    <div className="divider mb-4">
                      <span className="divider-text">or sign up with email</span>
                    </div>

                    <Form noValidate validated={validated} onSubmit={handleRegisterSubmit}>
                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label className="form-label">
                              Email Address <span className="text-danger">*</span>
                            </Form.Label>
                            <Form.Control
                              type="email"
                              name="email"
                              value={registerData.email}
                              onChange={handleRegisterChange}
                              required
                              placeholder="Enter your email"
                              className="form-control-custom"
                            />
                            <Form.Control.Feedback type="invalid">
                              Please provide a valid email address.
                            </Form.Control.Feedback>
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label className="form-label">
                              Account Type <span className="text-danger">*</span>
                            </Form.Label>
                            <Form.Select
                              name="role"
                              value={registerData.role}
                              onChange={handleRegisterChange}
                              required
                              className="form-control-custom"
                            >
                              <option value="JOB_SEEKER">Job Seeker</option>
                              <option value="EMPLOYER">Employer</option>
                            </Form.Select>
                          </Form.Group>
                        </Col>
                      </Row>

                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label className="form-label">
                              Password <span className="text-danger">*</span>
                            </Form.Label>
                            <Form.Control
                              type="password"
                              name="password"
                              value={registerData.password}
                              onChange={handleRegisterChange}
                              required
                              minLength={6}
                              placeholder="Create password"
                              className="form-control-custom"
                              isInvalid={validated && registerData.password.length > 0 && registerData.password.length < 6}
                            />
                            <Form.Control.Feedback type="invalid">
                              Password must be at least 6 characters.
                            </Form.Control.Feedback>
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label className="form-label">
                              Confirm Password <span className="text-danger">*</span>
                            </Form.Label>
                            <Form.Control
                              type="password"
                              name="confirmPassword"
                              value={registerData.confirmPassword}
                              onChange={handleRegisterChange}
                              required
                              placeholder="Confirm password"
                              className="form-control-custom"
                              isInvalid={validated && !passwordMatch && registerData.confirmPassword.length > 0}
                            />
                            <Form.Control.Feedback type="invalid">
                              {!passwordMatch ? 'Passwords do not match' : 'Please confirm your password.'}
                            </Form.Control.Feedback>
                            {passwordMatch && registerData.password && registerData.confirmPassword && (
                              <Form.Text className="text-success">
                                <i className="bi bi-check-circle-fill me-1"></i>
                                Passwords match
                              </Form.Text>
                            )}
                          </Form.Group>
                        </Col>
                      </Row>

                      <Button
                        variant="primary"
                        type="submit"
                        className="auth-button w-100"
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                            Creating Account...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-person-plus me-2"></i>
                            Create Account
                          </>
                        )}
                      </Button>
                    </Form>

                    <div className="text-center mt-4">
                      <p className="text-muted mb-0">
                        Already have an account?{' '}
                        <button
                          type="button"
                          className="auth-link-button"
                          onClick={() => handleTabSelect('login')}
                        >
                          Sign in here
                        </button>
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </Card.Body>
          </Card>

          {/* Footer */}
          <div className="text-center mt-4">
            <small className="text-muted">
              By continuing, you agree to our{' '}
              <Link to="/terms" className="auth-link-inline">Terms</Link>
              {' '}and{' '}
              <Link to="/privacy" className="auth-link-inline">Privacy Policy</Link>
            </small>
          </div>
        </Col>
      </Row>

      <style jsx>{`
        .auth-container {
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          padding: 20px;
        }
        .min-vh-100 {
          min-height: 100vh;
        }
        .auth-card {
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }
        .tab-navigation {
          border-bottom: 1px solid #e2e8f0;
        }
        .nav-tab {
          padding: 16px 32px;
          color: #6c757d;
          border-radius: 0;
          border: none;
          background: transparent;
          font-weight: 500;
          transition: all 0.3s ease;
        }
        .nav-tab.active {
          background: transparent !important;
          color: #0063af !important;
          border-bottom: 2px solid #0063af;
          font-weight: 600;
        }
        .nav-tab:hover {
          color: #0063af;
          background: transparent;
        }
        .tab-content-wrapper {
          padding: 2rem;
        }
        @media (max-width: 768px) {
          .tab-content-wrapper {
            padding: 1.5rem;
          }
        }
        .form-label {
          font-weight: 600;
          color: #2d3748;
          margin-bottom: 0.5rem;
        }
        .form-control-custom {
          border-radius: 8px;
          border: 1px solid #e2e8f0;
          padding: 12px;
          background: #fff;
          transition: all 0.3s ease;
        }
        .form-control-custom:focus, .form-select:focus {
          box-shadow: 0 0 0 3px rgba(0, 99, 175, 0.1);
          border-color: #0063af;
          background: #fff;
        }
        .auth-button {
          border-radius: 8px;
          font-size: 1.1rem;
          background: linear-gradient(135deg, #0063af, #004a87);
          border: none;
          padding: 12px;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .auth-button:hover:not(:disabled) {
          background: linear-gradient(135deg, #004a87, #003366);
          transform: translateY(-1px);
          box-shadow: 0 5px 15px rgba(0, 99, 175, 0.3);
        }
        .auth-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }
        .auth-link {
          color: #0063af;
          text-decoration: none;
          font-weight: 500;
          font-size: 0.9rem;
        }
        .auth-link:hover {
          color: #004a87;
          text-decoration: underline;
        }
        .auth-link-button {
          color: #0063af;
          background: none;
          border: none;
          font-weight: 500;
          text-decoration: none;
          cursor: pointer;
          padding: 0;
        }
        .auth-link-button:hover {
          color: #004a87;
          text-decoration: underline;
        }
        .auth-link-inline {
          color: #0063af;
          text-decoration: none;
        }
        .auth-link-inline:hover {
          color: #004a87;
          text-decoration: underline;
        }
        .alert-message {
          border-radius: 8px;
          border: none;
          margin-bottom: 1.5rem;
        }
        .brand-content {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
        }
        .rwanda-flag-icon {
          width: 40px;
          height: 24px;
          display: flex;
          border-radius: 2px;
          overflow: hidden;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        }
        .flag-blue {
          width: 33.3%;
          background-color: #20603f;
        }
        .flag-yellow {
          width: 33.3%;
          background-color: #fad201;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .sun {
          width: 12px;
          height: 12px;
          background-color: #0063af;
          border-radius: 50%;
        }
        .flag-green {
          width: 33.3%;
          background-color: #00a8ff;
        }
        .brand-text {
          background: linear-gradient(45deg, #0063af, #20603f);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 700;
          margin: 0;
          font-size: 1.8rem;
        }
        .tab-pane {
          animation: fadeIn 0.3s ease-in;
        }
        .divider {
          display: flex;
          align-items: center;
          text-align: center;
          margin: 20px 0;
        }
        .divider::before,
        .divider::after {
          content: '';
          flex: 1;
          border-bottom: 1px solid #e2e8f0;
        }
        .divider-text {
          padding: 0 15px;
          color: #6c757d;
          font-size: 0.9rem;
          font-weight: 500;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Google button styling */
        #googleSignUpButton,
        #googleSignInButton {
          display: flex;
          justify-content: center;
        }

        #googleSignUpButton > div,
        #googleSignInButton > div {
          width: 100% !important;
        }
      `}</style>
    </Container>
  );
};

export default Auth;