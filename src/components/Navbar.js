
import React from 'react';
import { Navbar, Nav, Container, Button, Dropdown, Badge } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import NotificationBell from './NotificationBell';


// // In src/components/Navbar.js, add this to the Nav section:
// import NotificationBell from './NotificationBell';

// // Add this inside the authenticated section of the Nav:
// {isAuthenticated && (
//   <NotificationBell />
// )}

const CustomNavbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActiveLink = (path) => {
    return location.pathname === path;
  };

  return (
    <Navbar expand="lg" className="sticky-top rwanda-navbar">
      <Container>
        <Navbar.Brand as={Link} to="/" className="navbar-brand-custom">
          <div className="brand-content">
            <div className="rwanda-flag-icon">
              <div className="flag-blue"></div>
              <div className="flag-yellow">
                <div className="sun"></div>
              </div>
              <div className="flag-green"></div>
            </div>
            <span className="brand-text">
              <strong>Rwanda</strong>JobPortal
            </span>
          </div>
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" className="navbar-toggler-custom" />
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link 
              as={Link} 
              to="/jobs" 
              className={`nav-link-custom ${isActiveLink('/jobs') ? 'active' : ''}`}
            >
              <i className="bi bi-briefcase me-1"></i>
              Jobs
              {isActiveLink('/jobs') && <div className="active-indicator"></div>}
            </Nav.Link>
            
            <Nav.Link 
              as={Link} 
              to="/employers" 
              className={`nav-link-custom ${isActiveLink('/employers') ? 'active' : ''}`}
            >
              <i className="bi bi-building me-1"></i>
              Employers
              {isActiveLink('/employers') && <div className="active-indicator"></div>}
            </Nav.Link>
            
            <Nav.Link 
              as={Link} 
              to="/companies" 
              className={`nav-link-custom ${isActiveLink('/companies') ? 'active' : ''}`}
            >
              <i className="bi bi-building me-1"></i>
              About Us
              {isActiveLink('/companies') && <div className="active-indicator"></div>}
            </Nav.Link>

            {isAuthenticated && user?.role === 'EMPLOYER' && (
              <Nav.Link 
                as={Link} 
                to="/employer/dashboard" 
                className={`nav-link-custom ${isActiveLink('/employer/dashboard') ? 'active' : ''}`}
              >
                <i className="bi bi-speedometer2 me-1"></i>
                Dashboard
                {isActiveLink('/employer/dashboard') && <div className="active-indicator"></div>}
              </Nav.Link>
            )}
            
            {isAuthenticated && user?.role === 'JOB_SEEKER' && (
              <Nav.Link 
                as={Link} 
                to="/jobseeker/dashboard" 
                className={`nav-link-custom ${isActiveLink('/jobseeker/dashboard') ? 'active' : ''}`}
              >
                <i className="bi bi-speedometer2 me-1"></i>
                Dashboard
                {isActiveLink('/jobseeker/dashboard') && <div className="active-indicator"></div>}
              </Nav.Link>
            )}
            
            {isAuthenticated && user?.role === 'ADMIN' && (
              <Nav.Link 
                as={Link} 
                to="/admin/dashboard" 
                className={`nav-link-custom ${isActiveLink('/admin/dashboard') ? 'active' : ''}`}
              >
                <i className="bi bi-shield-check me-1"></i>
                Admin
                {isActiveLink('/admin/dashboard') && <div className="active-indicator"></div>}
              </Nav.Link>
            )}
          </Nav>

          <Nav className="align-items-center">
            {isAuthenticated ? (
              <>
                {/* Notification Bell */}
                <div className="me-3">
                  <NotificationBell />
                </div>

                {/* User Dropdown */}
                <Dropdown align="end">
                  <Dropdown.Toggle variant="outline-light" id="user-dropdown" className="user-dropdown-toggle">
                    <div className="user-info">
                      <div className="user-avatar">
                        {user?.firstName?.charAt(0) || user?.email?.charAt(0) || 'U'}
                      </div>
                      <div className="user-details">
                        <span className="user-name">
                          {user?.firstName ? `${user.firstName} ${user.lastName}` : user?.email}
                        </span>
                        <span className="user-role">
                          <Badge bg="yellow" className="role-badge">
                            {user?.role?.replace('_', ' ')}
                          </Badge>
                        </span>
                      </div>
                      <i className="bi bi-chevron-down ms-2"></i>
                    </div>
                  </Dropdown.Toggle>

                  <Dropdown.Menu className="user-dropdown-menu">
                    <Dropdown.Item as={Link} to="/profile" className="dropdown-item-custom">
                      <i className="bi bi-person me-2"></i>
                      My Profile
                    </Dropdown.Item>
                    <Dropdown.Item as={Link} to="/settings" className="dropdown-item-custom">
                      <i className="bi bi-gear me-2"></i>
                      Settings
                    </Dropdown.Item>
                    <Dropdown.Divider />
                    <Dropdown.Item onClick={handleLogout} className="dropdown-item-custom text-danger">
                      <i className="bi bi-box-arrow-right me-2"></i>
                      Logout
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </>
            ) : (
              <div className="auth-buttons">
                <Button
                  variant="outline-light"
                  className="me-2 auth-btn login-btn"
                  onClick={() => navigate('/login')}
                >
                  <i className="bi bi-box-arrow-in-right me-1"></i>
                  Login
                </Button>
                <Button
                  variant="yellow"
                  className="auth-btn register-btn"
                  onClick={() => navigate('/register')}
                >
                  <i className="bi bi-person-plus me-1"></i>
                  Register
                </Button>
              </div>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>

      <style jsx>{`
        .rwanda-navbar {
          background: linear-gradient(135deg, #0063af 0%, #004a87 100%);
          box-shadow: 0 2px 20px rgba(0, 0, 0, 0.15);
          padding: 0.8rem 0;
          border-bottom: 3px solid #fad201;
        }

        .navbar-brand-custom {
          font-size: 1.5rem;
          font-weight: 700;
          color: #ffffff !important;
          text-decoration: none;
        }

        .brand-content {
          display: flex;
          align-items: center;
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
          background: linear-gradient(45deg, #ffffff, #fad201);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 700;
        }

        .nav-link-custom {
          color: #e8f4f8 !important;
          font-weight: 500;
          padding: 0.75rem 1rem !important;
          margin: 0 0.2rem;
          border-radius: 8px;
          transition: all 0.3s ease;
          position: relative;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .nav-link-custom:hover {
          background-color: rgba(255, 255, 255, 0.15);
          color: #ffffff !important;
          transform: translateY(-1px);
        }

        .nav-link-custom.active {
          background: linear-gradient(135deg, #fad201, #ffde29);
          color: #0063af !important;
          font-weight: 600;
        }

        .active-indicator {
          width: 4px;
          height: 4px;
          background-color: #20603f;
          border-radius: 50%;
          margin-left: auto;
        }

        .navbar-toggler-custom {
          border: 1px solid rgba(255, 255, 255, 0.3);
          padding: 0.25rem 0.5rem;
        }

        .navbar-toggler-custom:focus {
          box-shadow: 0 0 0 0.2rem rgba(250, 210, 1, 0.25);
        }

        .user-dropdown-toggle {
          background: transparent !important;
          border: 1px solid rgba(255, 255, 255, 0.3) !important;
          color: #ffffff !important;
          padding: 0.5rem 1rem;
          border-radius: 8px;
          transition: all 0.3s ease;
        }

        .user-dropdown-toggle:hover {
          background-color: rgba(255, 255, 255, 0.15) !important;
          border-color: #fad201 !important;
          transform: translateY(-1px);
        }

        .user-info {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .user-avatar {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: linear-gradient(135deg, #fad201, #ffde29);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #0063af;
          font-weight: 700;
          font-size: 0.9rem;
          border: 2px solid #ffffff;
        }

        .user-details {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .user-name {
          font-weight: 600;
          font-size: 0.9rem;
          color: #ffffff;
        }

        .role-badge {
          background: linear-gradient(135deg, #20603f, #2a7a4f) !important;
          color: white !important;
          font-size: 0.65rem;
          padding: 0.25rem 0.5rem;
          border: none;
        }

        .user-dropdown-menu {
          border: none;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
          padding: 0.5rem;
          margin-top: 0.5rem;
          min-width: 220px;
          border: 1px solid #e2e8f0;
        }

        .dropdown-item-custom {
          padding: 0.75rem 1rem;
          border-radius: 8px;
          color: #2d3748;
          font-weight: 500;
          transition: all 0.2s ease;
          display: flex;
          align-items: center;
        }

        .dropdown-item-custom:hover {
          background: linear-gradient(135deg, #f0f9ff, #e6f3ff);
          color: #0063af;
          transform: translateX(2px);
        }

        .auth-buttons {
          display: flex;
          gap: 0.75rem;
        }

        .auth-btn {
          border-radius: 8px;
          padding: 0.6rem 1.5rem;
          font-weight: 600;
          transition: all 0.3s ease;
          border-width: 2px;
          font-size: 0.9rem;
        }

        .login-btn {
          border-color: #fad201;
          color: #fad201;
        }

        .login-btn:hover {
          background-color: #fad201;
          border-color: #fad201;
          color: #0063af;
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(250, 210, 1, 0.3);
        }

        .register-btn {
          background: linear-gradient(135deg, #fad201, #ffde29);
          border-color: #fad201;
          color: #0063af;
        }

        .register-btn:hover {
          background: linear-gradient(135deg, #ffde29, #ffe552);
          border-color: #ffde29;
          color: #004a87;
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(250, 210, 1, 0.4);
        }

        /* Custom Badge Variant */
        .bg-yellow {
          background-color: #fad201 !important;
        }

        /* Responsive adjustments */
        @media (max-width: 991.98px) {
          .user-details {
            display: none;
          }
          
          .auth-buttons {
            flex-direction: column;
            width: 100%;
            margin-top: 1rem;
          }
          
          .auth-btn {
            width: 100%;
            margin: 0.25rem 0;
          }

          .nav-link-custom {
            padding: 1rem !important;
            margin: 0.25rem 0;
          }
        }

        @media (max-width: 767.98px) {
          .rwanda-navbar {
            padding: 0.6rem 0;
          }
          
          .brand-text {
            font-size: 1.3rem;
          }

          .rwanda-flag-icon {
            width: 32px;
            height: 20px;
          }
        }
      `}</style>
    </Navbar>
  );
};

export default CustomNavbar;