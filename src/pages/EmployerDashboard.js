

// import React, { useState, useEffect, useCallback } from 'react';
// import { Container, Row, Col, Card, Table, Badge, Button, Alert, Spinner, Modal, Form } from 'react-bootstrap';
// import { jobsAPI, applicationsAPI, employersAPI } from '../services/api';
// import { useAuth } from '../context/AuthContext';
// import ProtectedRoute from '../components/ProtectedRoute';

// const EmployerDashboard = () => {
//   const { user } = useAuth();
//   const [jobs, setJobs] = useState([]);
//   const [applications, setApplications] = useState([]);
//   const [employer, setEmployer] = useState(null);
//   const [showJobModal, setShowJobModal] = useState(false);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [stats, setStats] = useState({
//     totalJobs: 0,
//     totalApplications: 0,
//     pendingApplications: 0,
//     acceptedApplications: 0,
//     rejectedApplications: 0
//   });

//   const [newJob, setNewJob] = useState({
//     title: '',
//     description: '',
//     location: '',
//     jobType: 'FULL_TIME',
//     salaryRange: '',
//     requirements: ''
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

//       console.log('🔄 Fetching employer dashboard data for user:', user.id, user.email);

//       // First, get the employer profile for the current user
//       const employerResponse = await employersAPI.getByUserId(user.id);
//       console.log('📋 Employer response:', employerResponse);
      
//       const employerData = employerResponse.data;
      
//       if (!employerData) {
//         setError('Employer profile not found. Please complete your employer profile.');
//         setLoading(false);
//         return;
//       }

//       setEmployer(employerData);
//       console.log('✅ Employer profile found:', employerData.companyName, 'ID:', employerData.id);

//       // Fetch jobs and applications
//       await fetchJobs(employerData.id);
//       await fetchApplications(employerData.id);
      
//     } catch (error) {
//       console.error('❌ Error fetching dashboard data:', error);
//       setError('Failed to load dashboard data. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   }, [user]);

//   const fetchJobs = async (employerId) => {
//     try {
//       console.log('📋 Fetching jobs for employer:', employerId);
//       const jobsResponse = await jobsAPI.getByEmployer(employerId);
//       console.log('📋 Jobs response:', jobsResponse);
      
//       // Handle different response structures
//       const jobsData = Array.isArray(jobsResponse.data) 
//         ? jobsResponse.data 
//         : (jobsResponse.data?.data || []);
      
//       console.log('✅ Jobs found:', jobsData.length);
//       setJobs(jobsData);
//       return jobsData;
//     } catch (error) {
//       console.error('❌ Error fetching jobs:', error);
//       setJobs([]);
//       return [];
//     }
//   };

//   const fetchApplications = async (employerId) => {
//     try {
//       console.log('📬 Fetching applications for employer:', employerId);
//       const applicationsResponse = await applicationsAPI.getByEmployer(employerId);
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
//       calculateStatistics(applicationsData);
//       return applicationsData;
//     } catch (error) {
//       console.error('❌ Error fetching applications:', error);
//       setApplications([]);
//       calculateStatistics([]);
//       return [];
//     }
//   };

//   const calculateStatistics = (applicationsData) => {
//     // Ensure applicationsData is always an array
//     const safeApplications = Array.isArray(applicationsData) ? applicationsData : [];
    
//     console.log('📈 Calculating statistics from', safeApplications.length, 'applications');
    
//     const pendingApplications = safeApplications.filter(app => 
//       String(app.status).toUpperCase() === 'PENDING'
//     ).length;

//     const acceptedApplications = safeApplications.filter(app => 
//       String(app.status).toUpperCase() === 'ACCEPTED'
//     ).length;

//     const rejectedApplications = safeApplications.filter(app => 
//       String(app.status).toUpperCase() === 'REJECTED'
//     ).length;

//     const totalApplications = safeApplications.length;

//     const newStats = {
//       totalJobs: jobs.length,
//       totalApplications: totalApplications,
//       pendingApplications: pendingApplications,
//       acceptedApplications: acceptedApplications,
//       rejectedApplications: rejectedApplications
//     };

//     console.log('📊 Final statistics:', newStats);
//     setStats(newStats);
//   };

//   // Safe filter functions that handle non-array cases
//   const getApplicationsCountForJob = (jobId) => {
//     if (!Array.isArray(applications)) return 0;
//     return applications.filter(app => app.job?.id === jobId).length;
//   };

//   const getPendingApplicationsCountForJob = (jobId) => {
//     if (!Array.isArray(applications)) return 0;
//     return applications.filter(app => 
//       app.job?.id === jobId && String(app.status).toUpperCase() === 'PENDING'
//     ).length;
//   };

//   const handleCreateJob = async (e) => {
//     e.preventDefault();
//     try {
//       if (!employer) {
//         setError('Employer profile not found');
//         return;
//       }

//       const jobData = {
//         ...newJob,
//         employer: { id: employer.id },
//         companyName: employer.companyName,
//         isActive: true
//       };
      
//       console.log('📝 Creating job:', jobData);
//       const response = await jobsAPI.create(jobData);
      
//       if (response.data) {
//         setShowJobModal(false);
//         setNewJob({
//           title: '',
//           description: '',
//           location: '',
//           jobType: 'FULL_TIME',
//           salaryRange: '',
//           requirements: ''
//         });
//         // Refresh all data
//         fetchData();
//       }
//     } catch (error) {
//       console.error('❌ Error creating job:', error);
//       setError('Failed to create job. Please try again.');
//     }
//   };

//   const handleApplicationStatus = async (applicationId, status) => {
//     try {
//       console.log(`🔄 Updating application ${applicationId} to status: ${status}`);
//       await applicationsAPI.updateStatus(applicationId, status);
      
//       // Refresh applications to update UI
//       if (employer) {
//         await fetchApplications(employer.id);
//       }
      
//     } catch (error) {
//       console.error('❌ Error updating application status:', error);
//       setError('Failed to update application status.');
//     }
//   };

//   const toggleJobStatus = async (jobId, currentStatus) => {
//     try {
//       await jobsAPI.updateStatus(jobId, !currentStatus);
//       if (employer) {
//         await fetchJobs(employer.id);
//       }
//     } catch (error) {
//       console.error('❌ Error updating job status:', error);
//       setError('Failed to update job status.');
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

//   const getStatusDisplayText = (status) => {
//     const statusUpper = String(status).toUpperCase();
//     switch (statusUpper) {
//       case 'PENDING': return 'Pending Review';
//       case 'ACCEPTED': return 'Accepted';
//       case 'REJECTED': return 'Rejected';
//       case 'REVIEWED': return 'Reviewed';
//       default: return status;
//     }
//   };

//   const handleRefresh = () => {
//     fetchData();
//   };

//   const handleEditProfile = () => {
//     window.location.href = '/employer/profile';
//   };

//   const handleBrowseJobs = () => {
//     window.location.href = '/jobs';
//   };

//   if (loading) {
//     return (
//       <Container className="my-5">
//         <div className="text-center">
//           <Spinner animation="border" role="status" className="mb-3">
//             <span className="visually-hidden">Loading...</span>
//           </Spinner>
//           <p>Loading employer dashboard...</p>
//           <small className="text-muted">User: {user?.email}</small>
//         </div>
//       </Container>
//     );
//   }

//   if (error && !employer) {
//     return (
//       <Container className="my-5">
//         <Alert variant="danger">
//           <h4>Profile Setup Required</h4>
//           <p>{error}</p>
//           <Button variant="primary" onClick={() => window.location.href = '/employer/profile'}>
//             Complete Employer Profile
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
//               <h1 className="fw-bold">Employer Dashboard</h1>
//               <p className="text-muted">
//                 Manage your jobs and applications for <strong>{employer?.companyName}</strong>
//               </p>
//             </div>
//             <div className="d-flex gap-2">
//               <Button 
//                 variant="outline-primary" 
//                 onClick={handleEditProfile}
//               >
//                 Edit Profile
//               </Button>
//               <Button variant="primary" onClick={() => setShowJobModal(true)}>
//                 Post New Job
//               </Button>
//             </div>
//           </div>
//         </Col>
//       </Row>

//       {/* Statistics Cards */}
//       <Row className="mb-4">
//         <Col lg={3} className="mb-3">
//           <Card className="dashboard-card text-center">
//             <Card.Body>
//               <h3 className="text-primary">{stats.totalJobs}</h3>
//               <p className="text-muted mb-0">Total Jobs</p>
//             </Card.Body>
//           </Card>
//         </Col>
//         <Col lg={3} className="mb-3">
//           <Card className="dashboard-card text-center">
//             <Card.Body>
//               <h3 className="text-info">{stats.totalApplications}</h3>
//               <p className="text-muted mb-0">Total Applications</p>
//             </Card.Body>
//           </Card>
//         </Col>
//         <Col lg={3} className="mb-3">
//           <Card className="dashboard-card text-center">
//             <Card.Body>
//               <h3 className="text-warning">{stats.pendingApplications}</h3>
//               <p className="text-muted mb-0">Pending Applications</p>
//             </Card.Body>
//           </Card>
//         </Col>
//         <Col lg={3} className="mb-3">
//           <Card className="dashboard-card text-center">
//             <Card.Body>
//               <h3 className="text-success">{stats.acceptedApplications}</h3>
//               <p className="text-muted mb-0">Accepted Applications</p>
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>

//       <Row>
//         {/* Jobs Column */}
//         <Col lg={6} className="mb-4">
//           <Card className="dashboard-card">
//             <Card.Body>
//               <div className="d-flex justify-content-between align-items-center mb-4">
//                 <h5 className="mb-0">Your Jobs</h5>
//                 <Badge bg="primary">{stats.totalJobs} jobs</Badge>
//               </div>

//               {jobs.length === 0 ? (
//                 <div className="text-center py-4">
//                   <i className="bi bi-briefcase fs-1 text-muted mb-3"></i>
//                   <p className="text-muted">No jobs posted yet</p>
//                   <Button variant="primary" onClick={() => setShowJobModal(true)}>
//                     Post Your First Job
//                   </Button>
//                 </div>
//               ) : (
//                 <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
//                   {jobs.map(job => (
//                     <div key={job.id} className="border-bottom pb-3 mb-3">
//                       <div className="d-flex justify-content-between align-items-start">
//                         <div className="flex-grow-1">
//                           <h6 className="mb-1">{job.title}</h6>
//                           <p className="text-muted mb-1 small">{job.jobType}</p>
//                           <p className="text-muted mb-1 small">
//                             <i className="bi bi-geo-alt"></i> {job.location}
//                           </p>
//                           <div className="d-flex gap-3 mt-2">
//                             <small className="text-primary">
//                               <i className="bi bi-people me-1"></i>
//                               {getApplicationsCountForJob(job.id)} applications
//                             </small>
//                             {getPendingApplicationsCountForJob(job.id) > 0 && (
//                               <small className="text-warning">
//                                 <i className="bi bi-clock me-1"></i>
//                                 {getPendingApplicationsCountForJob(job.id)} pending
//                               </small>
//                             )}
//                           </div>
//                         </div>
//                         <div className="d-flex flex-column align-items-end gap-2">
//                           <Badge bg={job.isActive ? 'success' : 'secondary'}>
//                             {job.isActive ? 'Active' : 'Inactive'}
//                           </Badge>
//                           <Button
//                             variant="outline-secondary"
//                             size="sm"
//                             onClick={() => toggleJobStatus(job.id, job.isActive)}
//                           >
//                             {job.isActive ? 'Deactivate' : 'Activate'}
//                           </Button>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </Card.Body>
//           </Card>
//         </Col>

//         {/* Applications Column */}
//         <Col lg={6}>
//           <Card className="dashboard-card">
//             <Card.Body>
//               <div className="d-flex justify-content-between align-items-center mb-4">
//                 <h5 className="mb-0">Recent Applications</h5>
//                 {applications.length > 0 && (
//                   <Button 
//                     variant="outline-primary" 
//                     size="sm"
//                     onClick={handleBrowseJobs}
//                   >
//                     Browse Jobs
//                   </Button>
//                 )}
//               </div>

//               {!Array.isArray(applications) || applications.length === 0 ? (
//                 <div className="text-center py-4">
//                   <i className="bi bi-people fs-1 text-muted mb-3"></i>
//                   <p className="text-muted">No applications yet</p>
//                   {jobs.length === 0 && (
//                     <Button variant="outline-primary" onClick={() => setShowJobModal(true)}>
//                       Post a Job to Get Applications
//                     </Button>
//                   )}
//                 </div>
//               ) : (
//                 <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
//                   {applications.slice(0, 10).map(application => (
//                     <div key={application.id} className="border-bottom pb-3 mb-3">
//                       <div className="d-flex justify-content-between align-items-start mb-2">
//                         <div className="flex-grow-1">
//                           <h6 className="mb-1">{application.job?.title}</h6>
//                           <p className="text-muted mb-1 small">
//                             Applicant: {application.jobSeeker?.fullName || 'Unknown'}
//                           </p>
//                           {application.coverLetter && (
//                             <p className="small text-muted mb-2">
//                               {application.coverLetter.substring(0, 100)}...
//                             </p>
//                           )}
//                         </div>
//                         <Badge bg={getStatusVariant(application.status)}>
//                           {getStatusDisplayText(application.status)}
//                         </Badge>
//                       </div>
                      
//                       <div className="d-flex justify-content-between align-items-center">
//                         <small className="text-muted">
//                           Applied: {new Date(application.createdAt).toLocaleDateString()}
//                         </small>
                        
//                         {String(application.status).toUpperCase() === 'PENDING' && (
//                           <div className="d-flex gap-1">
//                             <Button
//                               variant="outline-success"
//                               size="sm"
//                               onClick={() => handleApplicationStatus(application.id, 'ACCEPTED')}
//                             >
//                               Accept
//                             </Button>
//                             <Button
//                               variant="outline-danger"
//                               size="sm"
//                               onClick={() => handleApplicationStatus(application.id, 'REJECTED')}
//                             >
//                               Reject
//                             </Button>
//                           </div>
//                         )}
//                       </div>
//                     </div>
//                   ))}
                  
//                   {applications.length > 10 && (
//                     <div className="text-center mt-3">
//                       <Button variant="outline-primary" size="sm">
//                         View All Applications ({applications.length})
//                       </Button>
//                     </div>
//                   )}
//                 </div>
//               )}
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>

//       {/* Create Job Modal */}
//       <Modal show={showJobModal} onHide={() => setShowJobModal(false)} size="lg">
//         <Modal.Header closeButton>
//           <Modal.Title>Post New Job</Modal.Title>
//         </Modal.Header>
//         <Form onSubmit={handleCreateJob}>
//           <Modal.Body>
//             <Row>
//               <Col md={6}>
//                 <Form.Group className="mb-3">
//                   <Form.Label>Job Title *</Form.Label>
//                   <Form.Control
//                     type="text"
//                     value={newJob.title}
//                     onChange={(e) => setNewJob({...newJob, title: e.target.value})}
//                     required
//                     placeholder="e.g., Senior Software Engineer"
//                   />
//                 </Form.Group>
//               </Col>
//               <Col md={6}>
//                 <Form.Group className="mb-3">
//                   <Form.Label>Location *</Form.Label>
//                   <Form.Control
//                     type="text"
//                     value={newJob.location}
//                     onChange={(e) => setNewJob({...newJob, location: e.target.value})}
//                     required
//                     placeholder="e.g., Kigali, Rwanda"
//                   />
//                 </Form.Group>
//               </Col>
//             </Row>

//             <Row>
//               <Col md={6}>
//                 <Form.Group className="mb-3">
//                   <Form.Label>Job Type *</Form.Label>
//                   <Form.Select
//                     value={newJob.jobType}
//                     onChange={(e) => setNewJob({...newJob, jobType: e.target.value})}
//                     required
//                   >
//                     <option value="FULL_TIME">Full Time</option>
//                     <option value="PART_TIME">Part Time</option>
//                     <option value="CONTRACT">Contract</option>
//                     <option value="FREELANCE">Freelance</option>
//                     <option value="INTERNSHIP">Internship</option>
//                     <option value="REMOTE">Remote</option>
//                   </Form.Select>
//                 </Form.Group>
//               </Col>
//               <Col md={6}>
//                 <Form.Group className="mb-3">
//                   <Form.Label>Salary Range</Form.Label>
//                   <Form.Control
//                     type="text"
//                     value={newJob.salaryRange}
//                     onChange={(e) => setNewJob({...newJob, salaryRange: e.target.value})}
//                     placeholder="e.g., $50,000 - $70,000"
//                   />
//                 </Form.Group>
//               </Col>
//             </Row>

//             <Form.Group className="mb-3">
//               <Form.Label>Job Description *</Form.Label>
//               <Form.Control
//                 as="textarea"
//                 rows={4}
//                 value={newJob.description}
//                 onChange={(e) => setNewJob({...newJob, description: e.target.value})}
//                 required
//                 placeholder="Describe the job responsibilities, expectations, and what makes your company great..."
//               />
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Label>Requirements</Form.Label>
//               <Form.Control
//                 as="textarea"
//                 rows={3}
//                 value={newJob.requirements}
//                 onChange={(e) => setNewJob({...newJob, requirements: e.target.value})}
//                 placeholder="List the required skills, experience, and qualifications..."
//               />
//             </Form.Group>
//           </Modal.Body>
//           <Modal.Footer>
//             <Button variant="secondary" onClick={() => setShowJobModal(false)}>
//               Cancel
//             </Button>
//             <Button variant="primary" type="submit">
//               Post Job
//             </Button>
//           </Modal.Footer>
//         </Form>
//       </Modal>
//     </Container>
//   );
// };

// const ProtectedEmployerDashboard = () => (
//   <ProtectedRoute requiredRole="EMPLOYER">
//     <EmployerDashboard />
//   </ProtectedRoute>
// );

// export default ProtectedEmployerDashboard;

import React, { useState, useEffect, useCallback } from 'react';
import { Container, Row, Col, Card, Table, Badge, Button, Alert, Spinner, Modal, Form } from 'react-bootstrap';
import { jobsAPI, applicationsAPI, employersAPI, jobSeekersAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ProtectedRoute from '../components/ProtectedRoute';

const EmployerDashboard = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [employer, setEmployer] = useState(null);
  const [showJobModal, setShowJobModal] = useState(false);
  const [showApplicantModal, setShowApplicantModal] = useState(false);
  const [selectedApplicant, setSelectedApplicant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stats, setStats] = useState({
    totalJobs: 0,
    totalApplications: 0,
    pendingApplications: 0,
    acceptedApplications: 0,
    rejectedApplications: 0
  });

  const [newJob, setNewJob] = useState({
    title: '',
    description: '',
    location: '',
    jobType: 'FULL_TIME',
    salaryRange: '',
    requirements: ''
  });

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      console.log('🔄 Fetching employer dashboard data for user:', user.id, user.email);

      // First, get the employer profile for the current user
      const employerResponse = await employersAPI.getByUserId(user.id);
      console.log('📋 Employer response:', employerResponse);
      
      const employerData = employerResponse.data;
      
      if (!employerData) {
        setError('Employer profile not found. Please complete your employer profile.');
        setLoading(false);
        return;
      }

      setEmployer(employerData);
      console.log('✅ Employer profile found:', employerData.companyName, 'ID:', employerData.id);

      // Fetch jobs and applications
      await fetchJobs(employerData.id);
      await fetchApplications(employerData.id);
      
    } catch (error) {
      console.error('❌ Error fetching dashboard data:', error);
      setError('Failed to load dashboard data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  const fetchJobs = async (employerId) => {
    try {
      console.log('📋 Fetching jobs for employer:', employerId);
      const jobsResponse = await jobsAPI.getByEmployer(employerId);
      console.log('📋 Jobs response:', jobsResponse);
      
      // Handle different response structures
      const jobsData = Array.isArray(jobsResponse.data) 
        ? jobsResponse.data 
        : (jobsResponse.data?.data || []);
      
      console.log('✅ Jobs found:', jobsData.length);
      setJobs(jobsData);
      return jobsData;
    } catch (error) {
      console.error('❌ Error fetching jobs:', error);
      setJobs([]);
      return [];
    }
  };

  const fetchApplications = async (employerId) => {
    try {
      console.log('📬 Fetching applications for employer:', employerId);
      const applicationsResponse = await applicationsAPI.getByEmployer(employerId);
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
      calculateStatistics(applicationsData);
      return applicationsData;
    } catch (error) {
      console.error('❌ Error fetching applications:', error);
      setApplications([]);
      calculateStatistics([]);
      return [];
    }
  };

  const fetchApplicantProfile = async (jobSeekerId) => {
    try {
      console.log('👤 Fetching applicant profile for job seeker:', jobSeekerId);
      const profileResponse = await jobSeekersAPI.getById(jobSeekerId);
      console.log('👤 Applicant profile response:', profileResponse);
      
      if (profileResponse.data) {
        setSelectedApplicant(profileResponse.data);
        setShowApplicantModal(true);
      } else {
        setError('Unable to load applicant profile');
      }
    } catch (error) {
      console.error('❌ Error fetching applicant profile:', error);
      setError('Failed to load applicant profile');
    }
  };

  const calculateStatistics = (applicationsData) => {
    // Ensure applicationsData is always an array
    const safeApplications = Array.isArray(applicationsData) ? applicationsData : [];
    
    console.log('📈 Calculating statistics from', safeApplications.length, 'applications');
    
    const pendingApplications = safeApplications.filter(app => 
      String(app.status).toUpperCase() === 'PENDING'
    ).length;

    const acceptedApplications = safeApplications.filter(app => 
      String(app.status).toUpperCase() === 'ACCEPTED'
    ).length;

    const rejectedApplications = safeApplications.filter(app => 
      String(app.status).toUpperCase() === 'REJECTED'
    ).length;

    const totalApplications = safeApplications.length;

    const newStats = {
      totalJobs: jobs.length,
      totalApplications: totalApplications,
      pendingApplications: pendingApplications,
      acceptedApplications: acceptedApplications,
      rejectedApplications: rejectedApplications
    };

    console.log('📊 Final statistics:', newStats);
    setStats(newStats);
  };

  // Safe filter functions that handle non-array cases
  const getApplicationsCountForJob = (jobId) => {
    if (!Array.isArray(applications)) return 0;
    return applications.filter(app => app.job?.id === jobId).length;
  };

  const getPendingApplicationsCountForJob = (jobId) => {
    if (!Array.isArray(applications)) return 0;
    return applications.filter(app => 
      app.job?.id === jobId && String(app.status).toUpperCase() === 'PENDING'
    ).length;
  };

  const handleCreateJob = async (e) => {
    e.preventDefault();
    try {
      if (!employer) {
        setError('Employer profile not found');
        return;
      }

      const jobData = {
        ...newJob,
        employer: { id: employer.id },
        companyName: employer.companyName,
        isActive: true
      };
      
      console.log('📝 Creating job:', jobData);
      const response = await jobsAPI.create(jobData);
      
      if (response.data) {
        setShowJobModal(false);
        setNewJob({
          title: '',
          description: '',
          location: '',
          jobType: 'FULL_TIME',
          salaryRange: '',
          requirements: ''
        });
        // Refresh all data
        fetchData();
      }
    } catch (error) {
      console.error('❌ Error creating job:', error);
      setError('Failed to create job. Please try again.');
    }
  };

  const handleApplicationStatus = async (applicationId, status) => {
    try {
      console.log(`🔄 Updating application ${applicationId} to status: ${status}`);
      await applicationsAPI.updateStatus(applicationId, status);
      
      // Refresh applications to update UI
      if (employer) {
        await fetchApplications(employer.id);
      }
      
    } catch (error) {
      console.error('❌ Error updating application status:', error);
      setError('Failed to update application status.');
    }
  };

  const toggleJobStatus = async (jobId, currentStatus) => {
    try {
      await jobsAPI.updateStatus(jobId, !currentStatus);
      if (employer) {
        await fetchJobs(employer.id);
      }
    } catch (error) {
      console.error('❌ Error updating job status:', error);
      setError('Failed to update job status.');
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

  const getStatusDisplayText = (status) => {
    const statusUpper = String(status).toUpperCase();
    switch (statusUpper) {
      case 'PENDING': return 'Pending Review';
      case 'ACCEPTED': return 'Accepted';
      case 'REJECTED': return 'Rejected';
      case 'REVIEWED': return 'Reviewed';
      default: return status;
    }
  };

  // Resume handling functions
  const handleViewResume = (resumeUrl) => {
    if (!resumeUrl) {
      setError('Resume URL not available');
      return;
    }
    
    try {
      // Open resume in a new tab for viewing
      if (resumeUrl.startsWith('http')) {
        window.open(resumeUrl, '_blank', 'noopener,noreferrer');
      } else {
        // Handle base64 encoded files or other formats
        handleResumePreview(resumeUrl);
      }
    } catch (error) {
      console.error('Error opening resume:', error);
      setError('Unable to open resume. Please try downloading instead.');
    }
  };

  const handleDownloadResume = (resumeUrl, fileName) => {
    if (!resumeUrl) {
      setError('Resume URL not available');
      return;
    }
    
    try {
      // Create a temporary anchor element for download
      const link = document.createElement('a');
      link.href = resumeUrl;
      link.download = fileName || 'resume.pdf';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      
      // Trigger download
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      console.log('Download initiated for:', fileName);
    } catch (error) {
      console.error('Error downloading resume:', error);
      setError('Unable to download resume. Please try again.');
    }
  };

  const handleResumePreview = (resumeData) => {
    // For base64 encoded files
    if (resumeData.startsWith('data:')) {
      const previewWindow = window.open('', '_blank');
      if (previewWindow) {
        previewWindow.document.write(`
          <html>
            <head><title>Resume Preview</title></head>
            <body style="margin: 0; padding: 0;">
              <iframe 
                src="${resumeData}" 
                style="width: 100%; height: 100vh; border: none;"
                title="Resume Preview"
              ></iframe>
            </body>
          </html>
        `);
      }
    } else {
      // Fallback to direct URL opening
      window.open(resumeData, '_blank', 'noopener,noreferrer');
    }
  };

  const getFileTypeInfo = (fileName) => {
    if (!fileName) return { type: 'unknown', icon: 'bi-file-earmark' };
    
    const extension = fileName.split('.').pop().toLowerCase();
    const fileTypes = {
      pdf: { type: 'PDF', icon: 'bi-file-earmark-pdf text-danger' },
      doc: { type: 'Word', icon: 'bi-file-earmark-word text-primary' },
      docx: { type: 'Word', icon: 'bi-file-earmark-word text-primary' },
      txt: { type: 'Text', icon: 'bi-file-earmark-text' },
    };
    
    return fileTypes[extension] || { type: 'Document', icon: 'bi-file-earmark' };
  };

  const hasResume = (applicant) => {
    return applicant?.resumeFileName && applicant?.resumeUrl;
  };

  const getFileSizeInfo = (fileSize) => {
    if (!fileSize) return '';
    
    const sizeInMB = fileSize / (1024 * 1024);
    return sizeInMB < 1 
      ? `${(fileSize / 1024).toFixed(1)} KB` 
      : `${sizeInMB.toFixed(1)} MB`;
  };

  const handleRefresh = () => {
    fetchData();
  };

  const handleEditProfile = () => {
    window.location.href = '/employer/profile';
  };

  const handleBrowseJobs = () => {
    window.location.href = '/jobs';
  };

  const handleViewApplicantProfile = (application) => {
    if (application.jobSeeker?.id) {
      fetchApplicantProfile(application.jobSeeker.id);
    } else {
      setError('Unable to load applicant information');
    }
  };

  if (loading) {
    return (
      <Container className="my-5">
        <div className="text-center">
          <Spinner animation="border" role="status" className="mb-3">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
          <p>Loading employer dashboard...</p>
          <small className="text-muted">User: {user?.email}</small>
        </div>
      </Container>
    );
  }

  if (error && !employer) {
    return (
      <Container className="my-5">
        <Alert variant="danger">
          <h4>Profile Setup Required</h4>
          <p>{error}</p>
          <Button variant="primary" onClick={() => window.location.href = '/employer/profile'}>
            Complete Employer Profile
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
            <span>{error}</span>
            <Button variant="outline-danger" size="sm" onClick={handleRefresh}>
              Retry
            </Button>
          </div>
        </Alert>
      )}

      {/* Header Section */}
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1 className="fw-bold">Employer Dashboard</h1>
              <p className="text-muted">
                Manage your jobs and applications for <strong>{employer?.companyName}</strong>
              </p>
            </div>
            <div className="d-flex gap-2">
              <Button 
                variant="outline-primary" 
                onClick={handleEditProfile}
              >
                Edit Profile
              </Button>
              <Button variant="primary" onClick={() => setShowJobModal(true)}>
                Post New Job
              </Button>
            </div>
          </div>
        </Col>
      </Row>

      {/* Statistics Cards */}
      <Row className="mb-4">
        <Col lg={3} className="mb-3">
          <Card className="dashboard-card text-center">
            <Card.Body>
              <h3 className="text-primary">{stats.totalJobs}</h3>
              <p className="text-muted mb-0">Total Jobs</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} className="mb-3">
          <Card className="dashboard-card text-center">
            <Card.Body>
              <h3 className="text-info">{stats.totalApplications}</h3>
              <p className="text-muted mb-0">Total Applications</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} className="mb-3">
          <Card className="dashboard-card text-center">
            <Card.Body>
              <h3 className="text-warning">{stats.pendingApplications}</h3>
              <p className="text-muted mb-0">Pending Applications</p>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={3} className="mb-3">
          <Card className="dashboard-card text-center">
            <Card.Body>
              <h3 className="text-success">{stats.acceptedApplications}</h3>
              <p className="text-muted mb-0">Accepted Applications</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        {/* Jobs Column */}
        <Col lg={6} className="mb-4">
          <Card className="dashboard-card">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="mb-0">Your Jobs</h5>
                <Badge bg="primary">{stats.totalJobs} jobs</Badge>
              </div>

              {jobs.length === 0 ? (
                <div className="text-center py-4">
                  <i className="bi bi-briefcase fs-1 text-muted mb-3"></i>
                  <p className="text-muted">No jobs posted yet</p>
                  <Button variant="primary" onClick={() => setShowJobModal(true)}>
                    Post Your First Job
                  </Button>
                </div>
              ) : (
                <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                  {jobs.map(job => (
                    <div key={job.id} className="border-bottom pb-3 mb-3">
                      <div className="d-flex justify-content-between align-items-start">
                        <div className="flex-grow-1">
                          <h6 className="mb-1">{job.title}</h6>
                          <p className="text-muted mb-1 small">{job.jobType}</p>
                          <p className="text-muted mb-1 small">
                            <i className="bi bi-geo-alt"></i> {job.location}
                          </p>
                          <div className="d-flex gap-3 mt-2">
                            <small className="text-primary">
                              <i className="bi bi-people me-1"></i>
                              {getApplicationsCountForJob(job.id)} applications
                            </small>
                            {getPendingApplicationsCountForJob(job.id) > 0 && (
                              <small className="text-warning">
                                <i className="bi bi-clock me-1"></i>
                                {getPendingApplicationsCountForJob(job.id)} pending
                              </small>
                            )}
                          </div>
                        </div>
                        <div className="d-flex flex-column align-items-end gap-2">
                          <Badge bg={job.isActive ? 'success' : 'secondary'}>
                            {job.isActive ? 'Active' : 'Inactive'}
                          </Badge>
                          <Button
                            variant="outline-secondary"
                            size="sm"
                            onClick={() => toggleJobStatus(job.id, job.isActive)}
                          >
                            {job.isActive ? 'Deactivate' : 'Activate'}
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>

        {/* Applications Column */}
        <Col lg={6}>
          <Card className="dashboard-card">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="mb-0">Recent Applications</h5>
                {applications.length > 0 && (
                  <Button 
                    variant="outline-primary" 
                    size="sm"
                    onClick={handleBrowseJobs}
                  >
                    Browse Jobs
                  </Button>
                )}
              </div>

              {!Array.isArray(applications) || applications.length === 0 ? (
                <div className="text-center py-4">
                  <i className="bi bi-people fs-1 text-muted mb-3"></i>
                  <p className="text-muted">No applications yet</p>
                  {jobs.length === 0 && (
                    <Button variant="outline-primary" onClick={() => setShowJobModal(true)}>
                      Post a Job to Get Applications
                    </Button>
                  )}
                </div>
              ) : (
                <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                  {applications.slice(0, 10).map(application => (
                    <div key={application.id} className="border-bottom pb-3 mb-3">
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <div className="flex-grow-1">
                          <h6 className="mb-1">{application.job?.title}</h6>
                          <p className="text-muted mb-1 small">
                            Applicant: {application.jobSeeker?.fullName || 'Unknown'}
                          </p>
                          {application.coverLetter && (
                            <p className="small text-muted mb-2">
                              {application.coverLetter.substring(0, 100)}...
                            </p>
                          )}
                        </div>
                        <Badge bg={getStatusVariant(application.status)}>
                          {getStatusDisplayText(application.status)}
                        </Badge>
                      </div>
                      
                      <div className="d-flex justify-content-between align-items-center">
                        <small className="text-muted">
                          Applied: {new Date(application.createdAt).toLocaleDateString()}
                        </small>
                        
                        <div className="d-flex gap-1">
                          <Button
                            variant="outline-info"
                            size="sm"
                            onClick={() => handleViewApplicantProfile(application)}
                          >
                            View Profile
                          </Button>
                          
                          {String(application.status).toUpperCase() === 'PENDING' && (
                            <>
                              <Button
                                variant="outline-success"
                                size="sm"
                                onClick={() => handleApplicationStatus(application.id, 'ACCEPTED')}
                              >
                                Accept
                              </Button>
                              <Button
                                variant="outline-danger"
                                size="sm"
                                onClick={() => handleApplicationStatus(application.id, 'REJECTED')}
                              >
                                Reject
                              </Button>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {applications.length > 10 && (
                    <div className="text-center mt-3">
                      <Button variant="outline-primary" size="sm">
                        View All Applications ({applications.length})
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Applicant Profile Modal */}
      <Modal show={showApplicantModal} onHide={() => setShowApplicantModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Applicant Profile</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedApplicant ? (
            <div>
              <Row className="mb-3">
                <Col md={6}>
                  <div className="mb-3">
                    <strong>Name:</strong> 
                    <div className="text-muted">{selectedApplicant.fullName || 'Not provided'}</div>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="mb-3">
                    <strong>Email:</strong>
                    <div className="text-muted">{selectedApplicant.user?.email || 'Not provided'}</div>
                  </div>
                </Col>
              </Row>

              <Row className="mb-3">
                <Col md={6}>
                  <div className="mb-3">
                    <strong>Phone:</strong>
                    <div className="text-muted">{selectedApplicant.phone || 'Not provided'}</div>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="mb-3">
                    <strong>Location:</strong>
                    <div className="text-muted">{selectedApplicant.address || 'Not provided'}</div>
                  </div>
                </Col>
              </Row>

              {selectedApplicant.skills && (
                <div className="mb-3">
                  <strong>Skills:</strong>
                  <div className="text-muted small">
                    {selectedApplicant.skills}
                  </div>
                </div>
              )}

              {selectedApplicant.summary && (
                <div className="mb-3">
                  <strong>Professional Summary:</strong>
                  <div className="text-muted small mt-1">
                    {selectedApplicant.summary}
                  </div>
                </div>
              )}

              {/* Enhanced Resume Section */}
              <div className="mb-3">
                <strong>Resume:</strong>
                <div className="text-muted small">
                  {hasResume(selectedApplicant) ? (
                    <div className="mt-2 p-3 border rounded">
                      <div className="d-flex align-items-center justify-content-between">
                        <div className="d-flex align-items-center">
                          <i className={`bi ${getFileTypeInfo(selectedApplicant.resumeFileName).icon} me-2 fs-4`}></i>
                          <div>
                            <div className="fw-medium">{selectedApplicant.resumeFileName}</div>
                            <div className="d-flex gap-3 text-muted small">
                              <span>
                                <i className="bi bi-filetype-pdf me-1"></i>
                                {getFileTypeInfo(selectedApplicant.resumeFileName).type} Document
                              </span>
                              {selectedApplicant.resumeFileSize && (
                                <span>
                                  <i className="bi bi-hdd me-1"></i>
                                  {getFileSizeInfo(selectedApplicant.resumeFileSize)}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="d-flex gap-2">
                          <Button 
                            variant="outline-primary" 
                            size="sm"
                            onClick={() => handleViewResume(selectedApplicant.resumeUrl)}
                            title="View Resume"
                          >
                            <i className="bi bi-eye me-1"></i> View
                          </Button>
                          <Button 
                            variant="outline-success" 
                            size="sm"
                            onClick={() => handleDownloadResume(selectedApplicant.resumeUrl, selectedApplicant.resumeFileName)}
                            title="Download Resume"
                          >
                            <i className="bi bi-download me-1"></i> Download
                          </Button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-2 p-3 border rounded bg-light">
                      <div className="d-flex align-items-center justify-content-between">
                        <div className="d-flex align-items-center">
                          <i className="bi bi-file-earmark-x text-warning me-2 fs-4"></i>
                          <div>
                            <div className="fw-medium text-warning">No Resume Available</div>
                            <small className="text-muted">
                              This applicant has not uploaded a resume yet
                            </small>
                          </div>
                        </div>
                        <Badge bg="warning">Not Available</Badge>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <Spinner animation="border" size="sm" className="me-2" />
              Loading applicant profile...
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowApplicantModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Create Job Modal */}
      <Modal show={showJobModal} onHide={() => setShowJobModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Post New Job</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleCreateJob}>
          <Modal.Body>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Job Title *</Form.Label>
                  <Form.Control
                    type="text"
                    value={newJob.title}
                    onChange={(e) => setNewJob({...newJob, title: e.target.value})}
                    required
                    placeholder="e.g., Senior Software Engineer"
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Location *</Form.Label>
                  <Form.Control
                    type="text"
                    value={newJob.location}
                    onChange={(e) => setNewJob({...newJob, location: e.target.value})}
                    required
                    placeholder="e.g., Kigali, Rwanda"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Job Type *</Form.Label>
                  <Form.Select
                    value={newJob.jobType}
                    onChange={(e) => setNewJob({...newJob, jobType: e.target.value})}
                    required
                  >
                    <option value="FULL_TIME">Full Time</option>
                    <option value="PART_TIME">Part Time</option>
                    <option value="CONTRACT">Contract</option>
                    <option value="FREELANCE">Freelance</option>
                    <option value="INTERNSHIP">Internship</option>
                    <option value="REMOTE">Remote</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Salary Range</Form.Label>
                  <Form.Control
                    type="text"
                    value={newJob.salaryRange}
                    onChange={(e) => setNewJob({...newJob, salaryRange: e.target.value})}
                    placeholder="e.g., $50,000 - $70,000"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Job Description *</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                value={newJob.description}
                onChange={(e) => setNewJob({...newJob, description: e.target.value})}
                required
                placeholder="Describe the job responsibilities, expectations, and what makes your company great..."
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Requirements</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                value={newJob.requirements}
                onChange={(e) => setNewJob({...newJob, requirements: e.target.value})}
                placeholder="List the required skills, experience, and qualifications..."
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowJobModal(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Post Job
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </Container>
  );
};

const ProtectedEmployerDashboard = () => (
  <ProtectedRoute requiredRole="EMPLOYER">
    <EmployerDashboard />
  </ProtectedRoute>
);

export default ProtectedEmployerDashboard;