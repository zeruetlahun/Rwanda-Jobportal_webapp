

// import React, { useState, useEffect } from 'react';
// import { Container, Row, Col, Card, Table, Badge, Button, Alert, Spinner } from 'react-bootstrap';
// import { applicationsAPI, jobSeekersAPI } from '../services/api';
// import { useAuth } from '../context/AuthContext';
// import ProtectedRoute from '../components/ProtectedRoute';
// import ResumeManager from '../components/ResumeManager';

// const JobSeekerDashboard = () => {
//   const { user } = useAuth();
//   const [applications, setApplications] = useState([]);
//   const [profile, setProfile] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     if (user) {
//       fetchData();
//     }
//   }, [user]);

//   const fetchData = async () => {
//     try {
//       setLoading(true);
//       setError('');

//       console.log('🔄 Fetching job seeker dashboard data for user:', user.id, user.email);

//       // First, get the job seeker profile for the current user
//       const profileResponse = await jobSeekersAPI.getByUserId(user.id);
//       console.log('📋 Profile response:', profileResponse);
      
//       const profileData = profileResponse.data;
      
//       if (!profileData) {
//         setError('Job seeker profile not found. Please complete your profile.');
//         setLoading(false);
//         return;
//       }

//       setProfile(profileData);
//       console.log('✅ Profile found:', profileData.fullName, 'ID:', profileData.id);

//       // Fetch applications using the actual job seeker ID
//       const applicationsResponse = await applicationsAPI.getByJobSeeker(profileData.id);
//       console.log('📬 Applications response:', applicationsResponse);
      
//       // Handle different response structures safely
//       let applicationsData = [];
      
//       if (Array.isArray(applicationsResponse.data)) {
//         applicationsData = applicationsResponse.data;
//       } else if (applicationsResponse.data && Array.isArray(applicationsResponse.data.data)) {
//         applicationsData = applicationsResponse.data.data;
//       } else if (applicationsResponse.data && applicationsResponse.data.applications) {
//         applicationsData = applicationsResponse.data.applications;
//       }
      
//       console.log('✅ Applications found:', applicationsData.length);
//       setApplications(applicationsData);
      
//     } catch (error) {
//       console.error('❌ Error fetching dashboard data:', error);
      
//       // Handle error message properly - extract string from object if needed
//       let errorMessage = 'Failed to load dashboard data. Please try again.';
//       if (error.response?.data) {
//         if (typeof error.response.data === 'string') {
//           errorMessage = error.response.data;
//         } else if (error.response.data.message) {
//           errorMessage = error.response.data.message;
//         } else if (typeof error.response.data === 'object') {
//           errorMessage = JSON.stringify(error.response.data);
//         }
//       }
      
//       setError(errorMessage);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getStatusVariant = (status) => {
//     const statusUpper = String(status).toUpperCase();
//     switch (statusUpper) {
//       case 'ACCEPTED': return 'success';
//       case 'REJECTED': return 'danger';
//       case 'REVIEWED': return 'info';
//       default: return 'warning';
//     }
//   };

//   const getStatusCount = (status) => {
//     if (!Array.isArray(applications)) return 0;
//     return applications.filter(app => String(app.status).toUpperCase() === status.toUpperCase()).length;
//   };

//   // Calculate statistics safely
//   const stats = {
//     totalApplications: Array.isArray(applications) ? applications.length : 0,
//     pendingReview: getStatusCount('PENDING'),
//     accepted: getStatusCount('ACCEPTED'),
//     rejected: getStatusCount('REJECTED'),
//     reviewed: getStatusCount('REVIEWED')
//   };

//   const formatDate = (dateString) => {
//     if (!dateString) return 'N/A';
//     try {
//       return new Date(dateString).toLocaleDateString('en-US', {
//         year: 'numeric',
//         month: 'short',
//         day: 'numeric'
//       });
//     } catch (error) {
//       return 'Invalid Date';
//     }
//   };

//   const handleRefresh = () => {
//     fetchData();
//   };

//   const handleStartApplying = () => {
//     window.location.href = '/jobs';
//   };

//   const handleCompleteProfile = () => {
//     window.location.href = '/jobseeker/profile';
//   };

//   if (loading) {
//     return (
//       <Container className="my-5">
//         <div className="text-center">
//           <Spinner animation="border" role="status" className="mb-3">
//             <span className="visually-hidden">Loading...</span>
//           </Spinner>
//           <p>Loading your dashboard...</p>
//         </div>
//       </Container>
//     );
//   }

//   if (error && !profile) {
//     return (
//       <Container className="my-5">
//         <Alert variant="warning">
//           <h4>Profile Setup Required</h4>
//           <p>{typeof error === 'string' ? error : JSON.stringify(error)}</p>
//           <Button variant="primary" onClick={handleCompleteProfile}>
//             Complete Your Profile
//           </Button>
//         </Alert>
//       </Container>
//     );
//   }

//   return (
//     <Container className="my-5">
//       {error && (
//         <Alert variant="danger" dismissible onClose={() => setError('')}>
//           <div className="d-flex align-items-center justify-content-between">
//             <span>{typeof error === 'string' ? error : JSON.stringify(error)}</span>
//             <Button variant="outline-danger" size="sm" onClick={handleRefresh}>
//               Retry
//             </Button>
//           </div>
//         </Alert>
//       )}

//       <Row className="mb-4">
//         <Col>
//           <div className="d-flex justify-content-between align-items-center">
//             <div>
//               <h1>Job Seeker Dashboard</h1>
//               <p className="text-muted">Manage your job applications and profile</p>
//             </div>
//             <Button 
//               variant="outline-primary" 
//               size="sm" 
//               onClick={handleRefresh}
//             >
//               Refresh
//             </Button>
//           </div>
//         </Col>
//       </Row>

//       {/* Statistics Cards */}
//       <Row className="mb-4">
//         <Col lg={3} className="mb-3">
//           <Card className="dashboard-card text-center">
//             <Card.Body>
//               <h3 className="text-primary">{stats.totalApplications}</h3>
//               <p className="text-muted mb-0">Total Applications</p>
//               {stats.totalApplications === 0 && (
//                 <small className="text-primary">Start applying to jobs!</small>
//               )}
//             </Card.Body>
//           </Card>
//         </Col>
//         <Col lg={3} className="mb-3">
//           <Card className="dashboard-card text-center">
//             <Card.Body>
//               <h3 className="text-warning">{stats.pendingReview}</h3>
//               <p className="text-muted mb-0">Pending Review</p>
//             </Card.Body>
//           </Card>
//         </Col>
//         <Col lg={3} className="mb-3">
//           <Card className="dashboard-card text-center">
//             <Card.Body>
//               <h3 className="text-success">{stats.accepted}</h3>
//               <p className="text-muted mb-0">Accepted</p>
//             </Card.Body>
//           </Card>
//         </Col>
//         <Col lg={3} className="mb-3">
//           <Card className="dashboard-card text-center">
//             <Card.Body>
//               <h3 className="text-danger">{stats.rejected}</h3>
//               <p className="text-muted mb-0">Not Selected</p>
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>

//       <Row>
//         <Col lg={4} className="mb-4">
//           {/* Profile Summary Card */}
//           <Card className="dashboard-card">
//             <Card.Body>
//               <div className="d-flex justify-content-between align-items-center mb-3">
//                 <h5 className="mb-0">Profile Summary</h5>
//                 <Button 
//                   variant="outline-primary" 
//                   size="sm"
//                   onClick={handleCompleteProfile}
//                 >
//                   Edit Profile
//                 </Button>
//               </div>
              
//               {profile ? (
//                 <div>
//                   <div className="mb-3">
//                     <strong>Name:</strong> 
//                     <div className="text-muted">{profile.fullName || 'Not provided'}</div>
//                   </div>
                  
//                   <div className="mb-3">
//                     <strong>Email:</strong>
//                     <div className="text-muted">{user?.email}</div>
//                   </div>
                  
//                   <div className="mb-3">
//                     <strong>Phone:</strong>
//                     <div className="text-muted">{profile.phone || 'Not provided'}</div>
//                   </div>
                  
//                   <div className="mb-3">
//                     <strong>Location:</strong>
//                     <div className="text-muted">{profile.address || 'Not provided'}</div>
//                   </div>

//                   {profile.skills && (
//                     <div className="mb-3">
//                       <strong>Skills:</strong>
//                       <div className="text-muted small">
//                         {profile.skills}
//                       </div>
//                     </div>
//                   )}

//                   {profile.summary && (
//                     <div>
//                       <strong>Professional Summary:</strong>
//                       <div className="text-muted small mt-1">
//                         {profile.summary.length > 100 
//                           ? `${profile.summary.substring(0, 100)}...` 
//                           : profile.summary
//                         }
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               ) : (
//                 <div className="text-center py-3">
//                   <p className="text-muted">Profile not completed</p>
//                   <Button variant="primary" size="sm" onClick={handleCompleteProfile}>
//                     Complete Profile
//                   </Button>
//                 </div>
//               )}
//             </Card.Body>
//           </Card>

//           {/* Resume Manager */}
//           <ResumeManager />
//         </Col>

//         <Col lg={8}>
//           {/* Recent Applications Card */}
//           <Card className="dashboard-card">
//             <Card.Body>
//               <div className="d-flex justify-content-between align-items-center mb-4">
//                 <h5 className="mb-0">Recent Applications</h5>
//                 {Array.isArray(applications) && applications.length > 0 && (
//                   <Button variant="primary" size="sm" onClick={handleStartApplying}>
//                     Browse Jobs
//                   </Button>
//                 )}
//               </div>

//               {!Array.isArray(applications) || applications.length === 0 ? (
//                 <div className="text-center py-5">
//                   <i className="bi bi-briefcase fs-1 text-muted mb-3"></i>
//                   <h5 className="text-muted">No applications yet</h5>
//                   <p className="text-muted mb-4">
//                     Start applying to jobs to see your applications here
//                   </p>
//                   <div className="d-flex gap-2 justify-content-center">
//                     <Button variant="primary" onClick={handleStartApplying}>
//                       Start Applying
//                     </Button>
//                     <Button variant="outline-primary" onClick={handleStartApplying}>
//                       Browse Jobs
//                     </Button>
//                   </div>
//                 </div>
//               ) : (
//                 <>
//                   <Table responsive hover>
//                     <thead>
//                       <tr>
//                         <th>Job Title</th>
//                         <th>Company</th>
//                         <th>Applied Date</th>
//                         <th>Status</th>
//                         <th>Actions</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {applications.slice(0, 10).map(application => (
//                         <tr key={application.id}>
//                           <td>
//                             <div className="fw-semibold">{application.job?.title}</div>
//                             <small className="text-muted">{application.job?.jobType}</small>
//                           </td>
//                           <td>{application.job?.companyName}</td>
//                           <td>{formatDate(application.createdAt)}</td>
//                           <td>
//                             <Badge bg={getStatusVariant(application.status)}>
//                               {application.status}
//                             </Badge>
//                           </td>
//                           <td>
//                             <Button
//                               variant="outline-primary"
//                               size="sm"
//                               onClick={() => window.location.href = `/jobs/${application.job?.id}`}
//                             >
//                               View Job
//                             </Button>
//                           </td>
//                         </tr>
//                       ))}
//                     </tbody>
//                   </Table>

//                   {applications.length > 10 && (
//                     <div className="text-center mt-3">
//                       <Button variant="outline-primary">
//                         View All Applications ({applications.length})
//                       </Button>
//                     </div>
//                   )}
//                 </>
//               )}
//             </Card.Body>
//           </Card>

//           {/* Application Statistics Chart */}
//           {Array.isArray(applications) && applications.length > 0 && (
//             <Card className="dashboard-card mt-4">
//               <Card.Body>
//                 <h5 className="mb-4">Application Status Overview</h5>
//                 <Row className="text-center">
//                   <Col>
//                     <div className="border-end">
//                       <div className="h4 text-primary mb-1">{stats.pendingReview}</div>
//                       <div className="text-muted small">Pending</div>
//                     </div>
//                   </Col>
//                   <Col>
//                     <div className="border-end">
//                       <div className="h4 text-info mb-1">{stats.reviewed}</div>
//                       <div className="text-muted small">Reviewed</div>
//                     </div>
//                   </Col>
//                   <Col>
//                     <div className="border-end">
//                       <div className="h4 text-success mb-1">{stats.accepted}</div>
//                       <div className="text-muted small">Accepted</div>
//                     </div>
//                   </Col>
//                   <Col>
//                     <div>
//                       <div className="h4 text-danger mb-1">{stats.rejected}</div>
//                       <div className="text-muted small">Rejected</div>
//                     </div>
//                   </Col>
//                 </Row>
//               </Card.Body>
//             </Card>
//           )}
//         </Col>
//       </Row>
//     </Container>
//   );
// };

// const ProtectedJobSeekerDashboard = () => (
//   <ProtectedRoute requiredRole="JOB_SEEKER">
//     <JobSeekerDashboard />
//   </ProtectedRoute>
// );

// export default ProtectedJobSeekerDashboard;


// import React, { useState, useEffect, useCallback } from 'react';
// import { 
//   Container, Row, Col, Card, Table, Badge, Button, Alert, Spinner, 
//   Modal, Form, ProgressBar, Nav, Tabs, Tab 
// } from 'react-bootstrap';
// import { applicationsAPI, jobSeekersAPI, jobsAPI } from '../services/api';
// import { useAuth } from '../context/AuthContext';
// import ProtectedRoute from '../components/ProtectedRoute';
// import ResumeManager from '../components/ResumeManager';
// import ApplicationTracker from '../components/ApplicationTracker';

// const JobSeekerDashboard = () => {
//   const { user } = useAuth();
//   const [applications, setApplications] = useState([]);
//   const [profile, setProfile] = useState(null);
//   const [savedJobs, setSavedJobs] = useState([]);
//   const [activeTab, setActiveTab] = useState('applications');
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [error, setError] = useState('');
//   const [showProfileModal, setShowProfileModal] = useState(false);
//   const [profileStats, setProfileStats] = useState({
//     completeness: 0,
//     missingFields: []
//   });

//   const [profileForm, setProfileForm] = useState({
//     fullName: '',
//     phone: '',
//     address: '',
//     summary: '',
//     skills: ''
//   });

//   useEffect(() => {
//     if (user) {
//       fetchData();
//     }
//   }, [user]);

//   const fetchData = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError('');

//       console.log('🔄 Fetching job seeker dashboard data for user:', user.id, user.email);

//       // Fetch profile
//       const profileResponse = await jobSeekersAPI.getByUserId(user.id);
//       console.log('📋 Profile response:', profileResponse);
      
//       let profileData;
      
//       // Handle different response formats
//       if (profileResponse && profileResponse.data) {
//         profileData = profileResponse.data;
//       } else if (Array.isArray(profileResponse)) {
//         profileData = profileResponse[0];
//       } else {
//         profileData = profileResponse;
//       }
      
//       if (!profileData) {
//         setError('Job seeker profile not found. Please complete your profile.');
//         setLoading(false);
//         return;
//       }

//       setProfile(profileData);
//       setProfileForm({
//         fullName: profileData.fullName || '',
//         phone: profileData.phone || '',
//         address: profileData.address || '',
//         summary: profileData.summary || '',
//         skills: profileData.skills || ''
//       });

//       console.log('✅ Profile found:', profileData.fullName, 'ID:', profileData.id);

//       // Fetch applications and saved jobs in parallel
//       await Promise.all([
//         fetchApplications(profileData.id),
//         fetchSavedJobs()
//       ]);
      
//       calculateProfileCompleteness(profileData);
      
//     } catch (error) {
//       console.error('❌ Error fetching dashboard data:', error);
//       handleFetchError(error);
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   }, [user]);

//   const fetchApplications = async (jobSeekerId) => {
//     try {
//       console.log('📬 Fetching applications for job seeker:', jobSeekerId);
//       const applicationsResponse = await applicationsAPI.getByJobSeeker(jobSeekerId);
//       console.log('📬 Applications response:', applicationsResponse);
      
//       let applicationsData = [];
      
//       if (Array.isArray(applicationsResponse)) {
//         applicationsData = applicationsResponse;
//       } else if (applicationsResponse && Array.isArray(applicationsResponse.data)) {
//         applicationsData = applicationsResponse.data;
//       } else if (applicationsResponse && applicationsResponse.data) {
//         applicationsData = Array.isArray(applicationsResponse.data) ? applicationsResponse.data : [applicationsResponse.data];
//       }
      
//       console.log('✅ Applications found:', applicationsData.length);
//       setApplications(applicationsData);
//       return applicationsData;
//     } catch (error) {
//       console.error('❌ Error fetching applications:', error);
//       setApplications([]);
//       return [];
//     }
//   };

//   const fetchSavedJobs = async () => {
//     try {
//       // This would be implemented based on your saved jobs API
//       console.log('💼 Fetching saved jobs...');
//       // const savedJobsResponse = await jobsAPI.getSavedJobs(user.id);
//       // setSavedJobs(savedJobsResponse.data || []);
      
//       // Mock data for now - replace with actual API call
//       setSavedJobs([]);
//     } catch (error) {
//       console.error('❌ Error fetching saved jobs:', error);
//       setSavedJobs([]);
//     }
//   };

//   const calculateProfileCompleteness = (profileData) => {
//     const fields = [
//       'fullName',
//       'phone', 
//       'address',
//       'summary',
//       'skills'
//     ];
    
//     const completedFields = fields.filter(field => 
//       profileData[field] && String(profileData[field]).trim().length > 0
//     );
    
//     const completeness = Math.round((completedFields.length / fields.length) * 100);
//     const missingFields = fields.filter(field => 
//       !profileData[field] || String(profileData[field]).trim().length === 0
//     );
    
//     setProfileStats({
//       completeness,
//       missingFields
//     });
//   };

//   const handleFetchError = (error) => {
//     let errorMessage = 'Failed to load dashboard data. Please try again.';
    
//     if (error.response) {
//       const serverError = error.response.data;
//       if (typeof serverError === 'string') {
//         errorMessage = serverError;
//       } else if (serverError.message) {
//         errorMessage = serverError.message;
//       } else if (serverError.error) {
//         errorMessage = serverError.error;
//       }
//     } else if (error.request) {
//       errorMessage = 'Network error. Please check your internet connection.';
//     } else {
//       errorMessage = error.message || errorMessage;
//     }
    
//     setError(errorMessage);
//   };

//   const handleRefresh = () => {
//     setRefreshing(true);
//     fetchData();
//   };

//   const handleUpdateProfile = async (e) => {
//     e.preventDefault();
//     try {
//       if (!profile) {
//         setError('Profile not found');
//         return;
//       }

//       const updatedProfile = {
//         ...profileForm,
//         id: profile.id
//       };

//       console.log('📝 Updating profile:', updatedProfile);
//       const response = await jobSeekersAPI.update(profile.id, updatedProfile);
      
//       if (response && (response.data || response.success)) {
//         setProfile(response.data || updatedProfile);
//         setShowProfileModal(false);
//         calculateProfileCompleteness(response.data || updatedProfile);
//         setError('');
//       } else {
//         throw new Error('Failed to update profile');
//       }
//     } catch (error) {
//       console.error('❌ Error updating profile:', error);
//       const errorMessage = error.response?.data?.message || error.message || 'Failed to update profile.';
//       setError(errorMessage);
//     }
//   };

//   const handleWithdrawApplication = async (applicationId) => {
//     try {
//       console.log('🗑️ Withdrawing application:', applicationId);
//       await applicationsAPI.withdraw(applicationId);
      
//       // Refresh applications
//       if (profile) {
//         await fetchApplications(profile.id);
//       }
      
//       setError('');
//     } catch (error) {
//       console.error('❌ Error withdrawing application:', error);
//       const errorMessage = error.response?.data?.message || error.message || 'Failed to withdraw application.';
//       setError(errorMessage);
//     }
//   };

//   const handleViewJobDetails = (jobId) => {
//     window.location.href = `/jobs/${jobId}`;
//   };

//   const handleStartApplying = () => {
//     window.location.href = '/jobs';
//   };

//   const handleCompleteProfile = () => {
//     setShowProfileModal(true);
//   };

//   const getStatusVariant = (status) => {
//     const statusUpper = String(status).toUpperCase();
//     switch (statusUpper) {
//       case 'ACCEPTED': return 'success';
//       case 'REJECTED': return 'danger';
//       case 'REVIEWED': return 'info';
//       default: return 'warning';
//     }
//   };

//   const getStatusDisplayText = (status) => {
//     const statusUpper = String(status).toUpperCase();
//     switch (statusUpper) {
//       case 'PENDING': return 'Under Review';
//       case 'ACCEPTED': return 'Accepted';
//       case 'REJECTED': return 'Not Selected';
//       case 'REVIEWED': return 'Reviewed';
//       default: return status;
//     }
//   };

//   const getStatusCount = (status) => {
//     if (!Array.isArray(applications)) return 0;
//     return applications.filter(app => String(app.status).toUpperCase() === status.toUpperCase()).length;
//   };

//   const getRecentApplications = () => {
//     if (!Array.isArray(applications)) return [];
//     return applications
//       .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
//       .slice(0, 10);
//   };

//   const formatDate = (dateString) => {
//     if (!dateString) return 'N/A';
//     try {
//       return new Date(dateString).toLocaleDateString('en-US', {
//         year: 'numeric',
//         month: 'short',
//         day: 'numeric'
//       });
//     } catch (error) {
//       return 'Invalid Date';
//     }
//   };

//   // Calculate statistics safely
//   const stats = {
//     totalApplications: Array.isArray(applications) ? applications.length : 0,
//     pendingReview: getStatusCount('PENDING'),
//     accepted: getStatusCount('ACCEPTED'),
//     rejected: getStatusCount('REJECTED'),
//     reviewed: getStatusCount('REVIEWED'),
//     profileCompleteness: profileStats.completeness
//   };

//   if (loading && !refreshing) {
//     return (
//       <Container className="my-5">
//         <div className="text-center py-5">
//           <Spinner animation="border" role="status" variant="primary" className="mb-3">
//             <span className="visually-hidden">Loading...</span>
//           </Spinner>
//           <h5>Loading Your Dashboard</h5>
//           <p className="text-muted">Preparing your career workspace...</p>
//         </div>
//       </Container>
//     );
//   }

//   if (error && !profile) {
//     return (
//       <Container className="my-5">
//         <Alert variant="warning">
//           <div className="text-center">
//             <i className="bi bi-person-plus fs-1 mb-3"></i>
//             <h4>Profile Setup Required</h4>
//             <p className="mb-3">{error}</p>
//             <Button variant="primary" onClick={handleCompleteProfile}>
//               Complete Your Profile
//             </Button>
//           </div>
//         </Alert>
//       </Container>
//     );
//   }

//   return (
//     <Container className="my-4">
//       {/* Error Alert */}
//       {error && (
//         <Alert variant="danger" dismissible onClose={() => setError('')} className="mb-4">
//           <div className="d-flex align-items-center justify-content-between">
//             <span>{error}</span>
//             <Button variant="outline-danger" size="sm" onClick={handleRefresh}>
//               Retry
//             </Button>
//           </div>
//         </Alert>
//       )}

//       {/* Header Section */}
//       <Row className="mb-4">
//         <Col>
//           <div className="d-flex justify-content-between align-items-center">
//             <div>
//               <h1 className="fw-bold h2">Job Seeker Dashboard</h1>
//               <p className="text-muted mb-0">
//                 Welcome back, <strong>{profile?.fullName || user?.email}</strong>
//               </p>
//             </div>
//             <div className="d-flex gap-2">
//               <Button 
//                 variant="outline-primary" 
//                 onClick={handleRefresh}
//                 disabled={refreshing}
//               >
//                 {refreshing ? (
//                   <>
//                     <Spinner animation="border" size="sm" className="me-2" />
//                     Refreshing...
//                   </>
//                 ) : (
//                   <>
//                     <i className="bi bi-arrow-clockwise me-2"></i>
//                     Refresh
//                   </>
//                 )}
//               </Button>
//               <Button variant="primary" onClick={handleStartApplying}>
//                 <i className="bi bi-search me-2"></i>
//                 Find Jobs
//               </Button>
//             </div>
//           </div>
//         </Col>
//       </Row>

//       {/* Statistics Cards */}
//       <Row className="mb-4">
//         <Col lg={2} md={4} className="mb-3">
//           <Card className="h-100 border-0 shadow-sm">
//             <Card.Body className="text-center">
//               <div className="text-primary mb-2">
//                 <i className="bi bi-send-check fs-1"></i>
//               </div>
//               <h3 className="text-primary">{stats.totalApplications}</h3>
//               <p className="text-muted mb-0">Applications</p>
//             </Card.Body>
//           </Card>
//         </Col>
//         <Col lg={2} md={4} className="mb-3">
//           <Card className="h-100 border-0 shadow-sm">
//             <Card.Body className="text-center">
//               <div className="text-warning mb-2">
//                 <i className="bi bi-clock fs-1"></i>
//               </div>
//               <h3 className="text-warning">{stats.pendingReview}</h3>
//               <p className="text-muted mb-0">Under Review</p>
//             </Card.Body>
//           </Card>
//         </Col>
//         <Col lg={2} md={4} className="mb-3">
//           <Card className="h-100 border-0 shadow-sm">
//             <Card.Body className="text-center">
//               <div className="text-success mb-2">
//                 <i className="bi bi-check-circle fs-1"></i>
//               </div>
//               <h3 className="text-success">{stats.accepted}</h3>
//               <p className="text-muted mb-0">Accepted</p>
//             </Card.Body>
//           </Card>
//         </Col>
//         <Col lg={2} md={4} className="mb-3">
//           <Card className="h-100 border-0 shadow-sm">
//             <Card.Body className="text-center">
//               <div className="text-info mb-2">
//                 <i className="bi bi-eye fs-1"></i>
//               </div>
//               <h3 className="text-info">{stats.reviewed}</h3>
//               <p className="text-muted mb-0">Reviewed</p>
//             </Card.Body>
//           </Card>
//         </Col>
//         <Col lg={2} md={4} className="mb-3">
//           <Card className="h-100 border-0 shadow-sm">
//             <Card.Body className="text-center">
//               <div className="text-danger mb-2">
//                 <i className="bi bi-x-circle fs-1"></i>
//               </div>
//               <h3 className="text-danger">{stats.rejected}</h3>
//               <p className="text-muted mb-0">Not Selected</p>
//             </Card.Body>
//           </Card>
//         </Col>
//         <Col lg={2} md={4} className="mb-3">
//           <Card className="h-100 border-0 shadow-sm">
//             <Card.Body className="text-center">
//               <div className="text-secondary mb-2">
//                 <i className="bi bi-person-check fs-1"></i>
//               </div>
//               <h3 className="text-secondary">{stats.profileCompleteness}%</h3>
//               <p className="text-muted mb-0">Profile Complete</p>
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>

//       {/* Main Content with Tabs */}
//       <Card className="border-0 shadow-sm">
//         <Card.Header className="bg-white border-0">
//           <Nav variant="tabs" activeKey={activeTab} onSelect={setActiveTab}>
//             <Nav.Item>
//               <Nav.Link eventKey="applications">
//                 <i className="bi bi-send-check me-2"></i>
//                 Applications ({stats.totalApplications})
//               </Nav.Link>
//             </Nav.Item>
//             <Nav.Item>
//               <Nav.Link eventKey="profile">
//                 <i className="bi bi-person me-2"></i>
//                 Profile ({stats.profileCompleteness}%)
//               </Nav.Link>
//             </Nav.Item>
//             <Nav.Item>
//               <Nav.Link eventKey="resume">
//                 <i className="bi bi-file-earmark me-2"></i>
//                 Resume & Documents
//               </Nav.Link>
//             </Nav.Item>
//           </Nav>
//         </Card.Header>
        
//         <Card.Body>
//           <Tabs activeKey={activeTab} onSelect={setActiveTab} className="border-0">
            
//             {/* Applications Tab */}
//             <Tab eventKey="applications" title={`Applications (${stats.totalApplications})`}>
//               {stats.totalApplications === 0 ? (
//                 <div className="text-center py-5">
//                   <i className="bi bi-briefcase fs-1 text-muted mb-3"></i>
//                   <h4 className="text-muted">No Applications Yet</h4>
//                   <p className="text-muted mb-4">
//                     Start your job search and apply to positions that match your skills
//                   </p>
//                   <div className="d-flex gap-2 justify-content-center">
//                     <Button variant="primary" size="lg" onClick={handleStartApplying}>
//                       <i className="bi bi-search me-2"></i>
//                       Find Jobs
//                     </Button>
//                     <Button variant="outline-primary" size="lg" onClick={() => setActiveTab('profile')}>
//                       <i className="bi bi-person me-2"></i>
//                       Complete Profile
//                     </Button>
//                   </div>
//                 </div>
//               ) : (
//                 <>
//                   <ApplicationTracker applications={applications} />
                  
//                   <div className="mt-4">
//                     <h5 className="mb-3">Recent Applications</h5>
//                     <Table responsive hover className="align-middle">
//                       <thead className="table-light">
//                         <tr>
//                           <th>Position</th>
//                           <th>Company</th>
//                           <th>Applied</th>
//                           <th>Status</th>
//                           <th>Actions</th>
//                         </tr>
//                       </thead>
//                       <tbody>
//                         {getRecentApplications().map(application => (
//                           <tr key={application.id}>
//                             <td>
//                               <div className="fw-semibold">{application.job?.title}</div>
//                               <small className="text-muted">{application.job?.jobType}</small>
//                             </td>
//                             <td>
//                               <div>{application.job?.employer?.companyName || application.job?.companyName}</div>
//                               <small className="text-muted">{application.job?.location}</small>
//                             </td>
//                             <td>{formatDate(application.createdAt)}</td>
//                             <td>
//                               <Badge bg={getStatusVariant(application.status)}>
//                                 {getStatusDisplayText(application.status)}
//                               </Badge>
//                             </td>
//                             <td>
//                               <div className="d-flex gap-1">
//                                 <Button
//                                   variant="outline-primary"
//                                   size="sm"
//                                   onClick={() => handleViewJobDetails(application.job?.id)}
//                                 >
//                                   View
//                                 </Button>
//                                 {application.status === 'PENDING' && (
//                                   <Button
//                                     variant="outline-danger"
//                                     size="sm"
//                                     onClick={() => handleWithdrawApplication(application.id)}
//                                   >
//                                     Withdraw
//                                   </Button>
//                                 )}
//                               </div>
//                             </td>
//                           </tr>
//                         ))}
//                       </tbody>
//                     </Table>
//                   </div>
//                 </>
//               )}
//             </Tab>

//             {/* Profile Tab */}
//             <Tab eventKey="profile" title={`Profile (${stats.profileCompleteness}%)`}>
//               <Row>
//                 <Col lg={8}>
//                   <Card className="border-0">
//                     <Card.Header className="bg-white border-0">
//                       <div className="d-flex justify-content-between align-items-center">
//                         <h5 className="mb-0">Profile Information</h5>
//                         <Button variant="outline-primary" size="sm" onClick={handleCompleteProfile}>
//                           <i className="bi bi-pencil me-2"></i>
//                           Edit Profile
//                         </Button>
//                       </div>
//                     </Card.Header>
//                     <Card.Body>
//                       {profileStats.completeness < 100 && (
//                         <Alert variant="warning" className="mb-4">
//                           <div className="d-flex justify-content-between align-items-center">
//                             <div>
//                               <strong>Complete your profile!</strong>
//                               <div className="small">
//                                 {profileStats.missingFields.length > 0 && (
//                                   <>Missing: {profileStats.missingFields.join(', ')}</>
//                                 )}
//                               </div>
//                             </div>
//                             <ProgressBar 
//                               now={profileStats.completeness} 
//                               className="w-50" 
//                               variant={profileStats.completeness < 50 ? 'danger' : profileStats.completeness < 80 ? 'warning' : 'success'}
//                             />
//                           </div>
//                         </Alert>
//                       )}

//                       <Row>
//                         <Col md={6}>
//                           <div className="mb-3">
//                             <label className="form-label fw-semibold">Full Name</label>
//                             <div className="text-muted">{profile?.fullName || 'Not provided'}</div>
//                           </div>
//                         </Col>
//                         <Col md={6}>
//                           <div className="mb-3">
//                             <label className="form-label fw-semibold">Email</label>
//                             <div className="text-muted">{user?.email}</div>
//                           </div>
//                         </Col>
//                       </Row>

//                       <Row>
//                         <Col md={6}>
//                           <div className="mb-3">
//                             <label className="form-label fw-semibold">Phone</label>
//                             <div className="text-muted">{profile?.phone || 'Not provided'}</div>
//                           </div>
//                         </Col>
//                         <Col md={6}>
//                           <div className="mb-3">
//                             <label className="form-label fw-semibold">Location</label>
//                             <div className="text-muted">{profile?.address || 'Not provided'}</div>
//                           </div>
//                         </Col>
//                       </Row>

//                       <div className="mb-3">
//                         <label className="form-label fw-semibold">Professional Summary</label>
//                         <div className="text-muted">
//                           {profile?.summary || 'No summary provided. Add a professional summary to stand out to employers.'}
//                         </div>
//                       </div>

//                       <div className="mb-3">
//                         <label className="form-label fw-semibold">Skills</label>
//                         <div className="text-muted">
//                           {profile?.skills ? (
//                             <div className="d-flex flex-wrap gap-1">
//                               {profile.skills.split(',').map((skill, index) => (
//                                 <Badge key={index} bg="light" text="dark" className="px-2 py-1">
//                                   {skill.trim()}
//                                 </Badge>
//                               ))}
//                             </div>
//                           ) : (
//                             'No skills listed. Add your skills to help employers find you.'
//                           )}
//                         </div>
//                       </div>
//                     </Card.Body>
//                   </Card>
//                 </Col>
//                 <Col lg={4}>
//                   <Card className="border-0 bg-light">
//                     <Card.Body>
//                       <h6 className="mb-3">Profile Tips</h6>
//                       <ul className="list-unstyled small">
//                         <li className="mb-2">✅ Complete all profile fields</li>
//                         <li className="mb-2">✅ Add a professional summary</li>
//                         <li className="mb-2">✅ List relevant skills</li>
//                         <li className="mb-2">✅ Keep contact information updated</li>
//                         <li className="mb-2">✅ Upload your resume</li>
//                       </ul>
//                     </Card.Body>
//                   </Card>
//                 </Col>
//               </Row>
//             </Tab>

//             {/* Resume Tab */}
//             <Tab eventKey="resume" title="Resume & Documents">
//               <ResumeManager />
//             </Tab>
//           </Tabs>
//         </Card.Body>
//       </Card>

//       {/* Profile Update Modal */}
//       <Modal show={showProfileModal} onHide={() => setShowProfileModal(false)} size="lg">
//         <Modal.Header closeButton>
//           <Modal.Title>Update Profile</Modal.Title>
//         </Modal.Header>
//         <Form onSubmit={handleUpdateProfile}>
//           <Modal.Body>
//             <Row>
//               <Col md={6}>
//                 <Form.Group className="mb-3">
//                   <Form.Label>Full Name *</Form.Label>
//                   <Form.Control
//                     type="text"
//                     value={profileForm.fullName}
//                     onChange={(e) => setProfileForm({...profileForm, fullName: e.target.value})}
//                     required
//                   />
//                 </Form.Group>
//               </Col>
//               <Col md={6}>
//                 <Form.Group className="mb-3">
//                   <Form.Label>Phone</Form.Label>
//                   <Form.Control
//                     type="tel"
//                     value={profileForm.phone}
//                     onChange={(e) => setProfileForm({...profileForm, phone: e.target.value})}
//                   />
//                 </Form.Group>
//               </Col>
//             </Row>

//             <Form.Group className="mb-3">
//               <Form.Label>Address</Form.Label>
//               <Form.Control
//                 type="text"
//                 value={profileForm.address}
//                 onChange={(e) => setProfileForm({...profileForm, address: e.target.value})}
//                 placeholder="City, Country"
//               />
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Label>Professional Summary</Form.Label>
//               <Form.Control
//                 as="textarea"
//                 rows={4}
//                 value={profileForm.summary}
//                 onChange={(e) => setProfileForm({...profileForm, summary: e.target.value})}
//                 placeholder="Describe your professional background, skills, and career objectives..."
//               />
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Label>Skills</Form.Label>
//               <Form.Control
//                 as="textarea"
//                 rows={3}
//                 value={profileForm.skills}
//                 onChange={(e) => setProfileForm({...profileForm, skills: e.target.value})}
//                 placeholder="List your skills separated by commas (e.g., JavaScript, React, Project Management)"
//               />
//               <Form.Text className="text-muted">
//                 Separate skills with commas for better formatting
//               </Form.Text>
//             </Form.Group>
//           </Modal.Body>
//           <Modal.Footer>
//             <Button variant="secondary" onClick={() => setShowProfileModal(false)}>
//               Cancel
//             </Button>
//             <Button variant="primary" type="submit">
//               Update Profile
//             </Button>
//           </Modal.Footer>
//         </Form>
//       </Modal>

//       {/* Refreshing Overlay */}
//       {refreshing && (
//         <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center bg-light bg-opacity-75" style={{ zIndex: 1050 }}>
//           <div className="text-center">
//             <Spinner animation="border" variant="primary" className="mb-3" />
//             <p className="text-muted">Refreshing dashboard...</p>
//           </div>
//         </div>
//       )}
//     </Container>
//   );
// };

// const ProtectedJobSeekerDashboard = () => (
//   <ProtectedRoute requiredRole="JOB_SEEKER">
//     <JobSeekerDashboard />
//   </ProtectedRoute>
// );

// export default ProtectedJobSeekerDashboard;


import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Badge, Button, Alert, Spinner } from 'react-bootstrap';
import { applicationsAPI, jobSeekersAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ProtectedRoute from '../components/ProtectedRoute';

const JobSeekerDashboard = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');

      console.log('🔄 Fetching job seeker dashboard data for user:', user.id, user.email);

      // First, get the job seeker profile for the current user
      const profileResponse = await jobSeekersAPI.getByUserId(user.id);
      console.log('📋 Profile response:', profileResponse);
      
      const profileData = profileResponse.data;
      
      if (!profileData) {
        setError('Job seeker profile not found. Please complete your profile.');
        setLoading(false);
        return;
      }

      setProfile(profileData);
      console.log('✅ Profile found:', profileData.fullName, 'ID:', profileData.id);

      // Fetch applications using the actual job seeker ID
      const applicationsResponse = await applicationsAPI.getByJobSeeker(profileData.id);
      console.log('📬 Applications response:', applicationsResponse);
      
      // Handle different response structures safely
      let applicationsData = [];
      
      if (Array.isArray(applicationsResponse.data)) {
        applicationsData = applicationsResponse.data;
      } else if (applicationsResponse.data && Array.isArray(applicationsResponse.data.data)) {
        applicationsData = applicationsResponse.data.data;
      } else if (applicationsResponse.data && applicationsResponse.data.applications) {
        applicationsData = applicationsResponse.data.applications;
      }
      
      console.log('✅ Applications found:', applicationsData.length);
      setApplications(applicationsData);
      
    } catch (error) {
      console.error('❌ Error fetching dashboard data:', error);
      
      // Handle error message properly - extract string from object if needed
      let errorMessage = 'Failed to load dashboard data. Please try again.';
      if (error.response?.data) {
        if (typeof error.response.data === 'string') {
          errorMessage = error.response.data;
        } else if (error.response.data.message) {
          errorMessage = error.response.data.message;
        } else if (typeof error.response.data === 'object') {
          errorMessage = JSON.stringify(error.response.data);
        }
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const getStatusVariant = (status) => {
    const statusUpper = String(status).toUpperCase();
    switch (statusUpper) {
      case 'ACCEPTED': return 'success';
      case 'REJECTED': return 'danger';
      case 'REVIEWED': return 'info';
      default: return 'warning';
    }
  };

  const getStatusCount = (status) => {
    if (!Array.isArray(applications)) return 0;
    return applications.filter(app => String(app.status).toUpperCase() === status.toUpperCase()).length;
  };

  // Calculate statistics safely
  const stats = {
    totalApplications: Array.isArray(applications) ? applications.length : 0,
    pendingReview: getStatusCount('PENDING'),
    accepted: getStatusCount('ACCEPTED'),
    rejected: getStatusCount('REJECTED'),
    reviewed: getStatusCount('REVIEWED')
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (error) {
      return 'Invalid Date';
    }
  };

  const handleRefresh = () => {
    fetchData();
  };

  const handleStartApplying = () => {
    window.location.href = '/jobs';
  };

  const handleCompleteProfile = () => {
    window.location.href = '/jobseeker/profile';
  };

  // Check if profile has a resume
  const hasResume = profile?.resumeFileName && profile?.resumeUrl;

  if (loading) {
    return (
      <Container className="my-5">
        <div className="text-center">
          <Spinner animation="border" role="status" className="mb-3">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
          <p>Loading your dashboard...</p>
        </div>
      </Container>
    );
  }

  if (error && !profile) {
    return (
      <Container className="my-5">
        <Alert variant="warning">
          <h4>Profile Setup Required</h4>
          <p>{typeof error === 'string' ? error : JSON.stringify(error)}</p>
          <Button variant="primary" onClick={handleCompleteProfile}>
            Complete Your Profile
          </Button>
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      {error && (
        <Alert variant="danger" dismissible onClose={() => setError('')}>
          <div className="d-flex align-items-center justify-content-between">
            <span>{typeof error === 'string' ? error : JSON.stringify(error)}</span>
            <Button variant="outline-danger" size="sm" onClick={handleRefresh}>
              Retry
            </Button>
          </div>
        </Alert>
      )}

      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1>Job Seeker Dashboard</h1>
              <p className="text-muted">Manage your job applications and profile</p>
            </div>
            {/* <Button 
              variant="outline-primary" 
              size="sm" 
              onClick={handleRefresh}
            >
              Refresh
            </Button> */}
          </div>
        </Col>
      </Row>

      {/* Statistics Cards */}
      <Row className="mb-4">
        <Col lg={3} className="mb-3">
          <Card className="dashboard-card text-center">
            <Card.Body>
              <h3 className="text-primary">{stats.totalApplications}</h3>
              <p className="text-muted mb-0">Total Applications</p>
              {stats.totalApplications === 0 && (
                <small className="text-primary">Start applying to jobs!</small>
              )}
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} className="mb-3">
          <Card className="dashboard-card text-center">
            <Card.Body>
              <h3 className="text-warning">{stats.pendingReview}</h3>
              <p className="text-muted mb-0">Pending Review</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} className="mb-3">
          <Card className="dashboard-card text-center">
            <Card.Body>
              <h3 className="text-success">{stats.accepted}</h3>
              <p className="text-muted mb-0">Accepted</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} className="mb-3">
          <Card className="dashboard-card text-center">
            <Card.Body>
              <h3 className="text-danger">{stats.rejected}</h3>
              <p className="text-muted mb-0">Not Selected</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col lg={4} className="mb-4">
          {/* Profile Summary Card */}
          <Card className="dashboard-card">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="mb-0">Profile Summary</h5>
                <Button 
                  variant="outline-primary" 
                  size="sm"
                  onClick={handleCompleteProfile}
                >
                  Edit Profile
                </Button>
              </div>
              
              {profile ? (
                <div>
                  <div className="mb-3">
                    <strong>Name:</strong> 
                    <div className="text-muted">{profile.fullName || 'Not provided'}</div>
                  </div>
                  
                  <div className="mb-3">
                    <strong>Email:</strong>
                    <div className="text-muted">{user?.email}</div>
                  </div>
                  
                  <div className="mb-3">
                    <strong>Phone:</strong>
                    <div className="text-muted">{profile.phone || 'Not provided'}</div>
                  </div>
                  
                  <div className="mb-3">
                    <strong>Location:</strong>
                    <div className="text-muted">{profile.address || 'Not provided'}</div>
                  </div>

                  {profile.skills && (
                    <div className="mb-3">
                      <strong>Skills:</strong>
                      <div className="text-muted small">
                        {profile.skills}
                      </div>
                    </div>
                  )}

                  {profile.summary && (
                    <div>
                      <strong>Professional Summary:</strong>
                      <div className="text-muted small mt-1">
                        {profile.summary.length > 100 
                          ? `${profile.summary.substring(0, 100)}...` 
                          : profile.summary
                        }
                      </div>
                    </div>
                  )}

                  {/* Resume Status */}
                  <div className="mt-3 pt-3 border-top">
                    <strong>Resume:</strong>
                    <div className="text-muted small">
                      {hasResume ? (
                        <div className="d-flex align-items-center justify-content-between">
                          <span>
                            <i className="bi bi-file-earmark-check text-success me-1"></i>
                            {profile.resumeFileName}
                          </span>
                          <Badge bg="success" className="ms-2">Uploaded</Badge>
                        </div>
                      ) : (
                        <div className="d-flex align-items-center justify-content-between">
                          <span>
                            <i className="bi bi-file-earmark-x text-warning me-1"></i>
                            No resume uploaded
                          </span>
                          <Badge bg="warning" className="ms-2">Required</Badge>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-3">
                  <p className="text-muted">Profile not completed</p>
                  <Button variant="primary" size="sm" onClick={handleCompleteProfile}>
                    Complete Profile
                  </Button>
                </div>
              )}
            </Card.Body>
          </Card>

        </Col>

        <Col lg={8}>
          {/* Recent Applications Card */}
          <Card className="dashboard-card">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="mb-0">Recent Applications</h5>
                {Array.isArray(applications) && applications.length > 0 && (
                  <Button variant="primary" size="sm" onClick={handleStartApplying}>
                    Browse Jobs
                  </Button>
                )}
              </div>

              {!Array.isArray(applications) || applications.length === 0 ? (
                <div className="text-center py-5">
                  <i className="bi bi-briefcase fs-1 text-muted mb-3"></i>
                  <h5 className="text-muted">No applications yet</h5>
                  <p className="text-muted mb-4">
                    Start applying to jobs to see your applications here
                  </p>
                  <div className="d-flex gap-2 justify-content-center">
                    <Button variant="primary" onClick={handleStartApplying}>
                      Start Applying
                    </Button>
                    <Button variant="outline-primary" onClick={handleStartApplying}>
                      Browse Jobs
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <Table responsive hover>
                    <thead>
                      <tr>
                        <th>Job Title</th>
                        <th>Company</th>
                        <th>Applied Date</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {applications.slice(0, 10).map(application => (
                        <tr key={application.id}>
                          <td>
                            <div className="fw-semibold">{application.job?.title}</div>
                            <small className="text-muted">{application.job?.jobType}</small>
                          </td>
                          <td>{application.job?.companyName}</td>
                          <td>{formatDate(application.createdAt)}</td>
                          <td>
                            <Badge bg={getStatusVariant(application.status)}>
                              {application.status}
                            </Badge>
                          </td>
                          <td>
                            <Button
                              variant="outline-primary"
                              size="sm"
                              onClick={() => window.location.href = `/jobs/${application.job?.id}`}
                            >
                              View Job
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>

                  {applications.length > 10 && (
                    <div className="text-center mt-3">
                      <Button variant="outline-primary">
                        View All Applications ({applications.length})
                      </Button>
                    </div>
                  )}
                </>
              )}
            </Card.Body>
          </Card>

          {/* Application Statistics Chart */}
          {Array.isArray(applications) && applications.length > 0 && (
            <Card className="dashboard-card mt-4">
              <Card.Body>
                <h5 className="mb-4">Application Status Overview</h5>
                <Row className="text-center">
                  <Col>
                    <div className="border-end">
                      <div className="h4 text-primary mb-1">{stats.pendingReview}</div>
                      <div className="text-muted small">Pending</div>
                    </div>
                  </Col>
                  <Col>
                    <div className="border-end">
                      <div className="h4 text-info mb-1">{stats.reviewed}</div>
                      <div className="text-muted small">Reviewed</div>
                    </div>
                  </Col>
                  <Col>
                    <div className="border-end">
                      <div className="h4 text-success mb-1">{stats.accepted}</div>
                      <div className="text-muted small">Accepted</div>
                    </div>
                  </Col>
                  <Col>
                    <div>
                      <div className="h4 text-danger mb-1">{stats.rejected}</div>
                      <div className="text-muted small">Rejected</div>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          )}
        </Col>
      </Row>
    </Container>
  );
};

const ProtectedJobSeekerDashboard = () => (
  <ProtectedRoute requiredRole="JOB_SEEKER">
    <JobSeekerDashboard />
  </ProtectedRoute>
);

export default ProtectedJobSeekerDashboard;