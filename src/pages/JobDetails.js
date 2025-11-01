// // 

// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { Container, Row, Col, Card, Button, Badge, Alert, Modal, Form } from 'react-bootstrap';
// import { jobsAPI, applicationsAPI, jobSeekersAPI } from '../services/api';
// import { useAuth } from '../context/AuthContext';

// const JobDetails = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { user, isAuthenticated } = useAuth();
  
//   const [job, setJob] = useState(null);
//   const [jobSeekerProfile, setJobSeekerProfile] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [applying, setApplying] = useState(false);
//   const [applicationSuccess, setApplicationSuccess] = useState(false);
//   const [showApplicationModal, setShowApplicationModal] = useState(false);
//   const [coverLetter, setCoverLetter] = useState('');

//   useEffect(() => {
//     fetchJobDetails();
//     if (isAuthenticated && user?.role === 'JOB_SEEKER') {
//       fetchJobSeekerProfile();
//     }
//   }, [id, user, isAuthenticated]);

//   const fetchJobDetails = async () => {
//     try {
//       setLoading(true);
//       const response = await jobsAPI.getById(id);
//       setJob(response.data);
//     } catch (error) {
//       setError('Failed to load job details');
//       console.error('Error fetching job:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchJobSeekerProfile = async () => {
//     try {
//       const response = await jobSeekersAPI.getByUserId(user.id);
//       setJobSeekerProfile(response.data);
//     } catch (error) {
//       console.error('Error fetching job seeker profile:', error);
//     }
//   };

//   const handleApplyClick = () => {
//     if (!isAuthenticated) {
//       navigate('/login');
//       return;
//     }

//     if (user.role !== 'JOB_SEEKER') {
//       alert('Only job seekers can apply for jobs');
//       return;
//     }

//     if (!jobSeekerProfile) {
//       setError('Please complete your job seeker profile before applying for jobs.');
//       return;
//     }

//     setShowApplicationModal(true);
//   };

//   const submitApplication = async () => {
//     if (!jobSeekerProfile) {
//       setError('Job seeker profile not found. Please complete your profile.');
//       return;
//     }

//     setApplying(true);
//     try {
//       const applicationData = {
//         job: { id: job.id },
//         jobSeeker: { id: jobSeekerProfile.id },
//         coverLetter: coverLetter || `Application for ${job.title} position at ${job.companyName}`
//       };

//       await applicationsAPI.create(applicationData);
//       setApplicationSuccess(true);
//       setShowApplicationModal(false);
//       setCoverLetter('');
//     } catch (error) {
//       console.error('Application error:', error);
//       const errorMessage = error.response?.data || 'Failed to apply for job. Please try again.';
//       setError(errorMessage);
//     } finally {
//       setApplying(false);
//     }
//   };

//   if (loading) {
//     return (
//       <Container className="my-5">
//         <div className="text-center">Loading job details...</div>
//       </Container>
//     );
//   }

//   if (!job) {
//     return (
//       <Container className="my-5">
//         <div className="text-center">Job not found</div>
//       </Container>
//     );
//   }

//   return (
//     <Container className="my-5">
//       {applicationSuccess && (
//         <Alert variant="success" className="mb-4">
//           <h5>Application Submitted Successfully!</h5>
//           <p className="mb-0">Your application for {job.title} has been submitted.</p>
//         </Alert>
//       )}

//       {error && (
//         <Alert variant="danger" className="mb-4">
//           {error}
//         </Alert>
//       )}

//       <Row>
//         <Col lg={8}>
//           <Card className="mb-4">
//             <Card.Body>
//               <div className="d-flex justify-content-between align-items-start mb-3">
//                 <div>
//                   <h1>{job.title}</h1>
//                   <h4 className="text-muted">{job.companyName}</h4>
//                 </div>
//                 <Badge bg="primary" className="fs-6">
//                   {job.jobType}
//                 </Badge>
//               </div>

//               <div className="mb-4">
//                 <p className="text-muted mb-2">
//                   <i className="bi bi-geo-alt"></i> {job.location}
//                 </p>
//                 <p className="mb-2">
//                   <strong>Salary:</strong> {job.salaryRange}
//                 </p>
//                 <p className="mb-2">
//                   <strong>Posted:</strong> {new Date(job.createdAt).toLocaleDateString()}
//                 </p>
//               </div>

//               <div className="mb-4">
//                 <h5>Job Description</h5>
//                 <p style={{ whiteSpace: 'pre-line' }}>{job.description}</p>
//               </div>

//               {job.requirements && (
//                 <div className="mb-4">
//                   <h5>Requirements</h5>
//                   <p style={{ whiteSpace: 'pre-line' }}>{job.requirements}</p>
//                 </div>
//               )}
//             </Card.Body>
//           </Card>
//         </Col>

//         <Col lg={4}>
//           <Card>
//             <Card.Body>
//               <h5>Apply for this Job</h5>
//               {isAuthenticated && user.role === 'JOB_SEEKER' ? (
//                 <>
//                   <p className="text-muted mb-3">
//                     Ready to apply for this position?
//                   </p>
//                   <Button
//                     variant="primary"
//                     size="lg"
//                     className="w-100"
//                     onClick={handleApplyClick}
//                     disabled={applying || applicationSuccess}
//                   >
//                     {applying ? 'Applying...' : 'Apply Now'}
//                   </Button>
                  
//                   {!jobSeekerProfile && (
//                     <Alert variant="warning" className="mt-3">
//                       <small>Please complete your profile to apply for jobs.</small>
//                     </Alert>
//                   )}
//                 </>
//               ) : isAuthenticated ? (
//                 <Alert variant="warning">
//                   Only job seekers can apply for jobs.
//                 </Alert>
//               ) : (
//                 <>
//                   <p className="text-muted mb-3">
//                     Please login as a job seeker to apply for this position.
//                   </p>
//                   <Button
//                     variant="primary"
//                     size="lg"
//                     className="w-100"
//                     onClick={() => navigate('/login')}
//                   >
//                     Login to Apply
//                   </Button>
//                 </>
//               )}
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>

//       {/* Application Modal */}
//       <Modal show={showApplicationModal} onHide={() => setShowApplicationModal(false)}>
//         <Modal.Header closeButton>
//           <Modal.Title>Apply for {job.title}</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           <Form.Group className="mb-3">
//             <Form.Label>Cover Letter (Optional)</Form.Label>
//             <Form.Control
//               as="textarea"
//               rows={4}
//               value={coverLetter}
//               onChange={(e) => setCoverLetter(e.target.value)}
//               placeholder="Tell the employer why you're a good fit for this position..."
//             />
//           </Form.Group>
//           <div className="text-muted small">
//             <strong>Applying as:</strong> {jobSeekerProfile?.fullName || 'Unknown'} ({user?.email})
//           </div>
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={() => setShowApplicationModal(false)}>
//             Cancel
//           </Button>
//           <Button 
//             variant="primary" 
//             onClick={submitApplication}
//             disabled={applying}
//           >
//             {applying ? 'Submitting...' : 'Submit Application'}
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </Container>
//   );
// };

// export default JobDetails;



// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { Container, Row, Col, Card, Button, Badge, Alert, Modal, Form } from 'react-bootstrap';
// import { jobsAPI, applicationsAPI, jobSeekersAPI } from '../services/api';
// import { useAuth } from '../context/AuthContext';

// const JobDetails = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { user, isAuthenticated } = useAuth();
  
//   const [job, setJob] = useState(null);
//   const [jobSeekerProfile, setJobSeekerProfile] = useState(null);
//   const [existingApplications, setExistingApplications] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [applying, setApplying] = useState(false);
//   const [applicationSuccess, setApplicationSuccess] = useState(false);
//   const [showApplicationModal, setShowApplicationModal] = useState(false);
//   const [coverLetter, setCoverLetter] = useState('');
//   const [hasAlreadyApplied, setHasAlreadyApplied] = useState(false);

//   useEffect(() => {
//     fetchJobDetails();
//     if (isAuthenticated && user?.role === 'JOB_SEEKER') {
//       fetchJobSeekerProfile();
//     }
//   }, [id, user, isAuthenticated]);

//   const fetchJobDetails = async () => {
//     try {
//       setLoading(true);
//       const response = await jobsAPI.getById(id);
//       setJob(response.data);
//     } catch (error) {
//       setError('Failed to load job details');
//       console.error('Error fetching job:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchJobSeekerProfile = async () => {
//     try {
//       const response = await jobSeekersAPI.getByUserId(user.id);
//       const profile = response.data;
//       setJobSeekerProfile(profile);
      
//       // If profile exists, check if user has already applied to this job
//       if (profile) {
//         checkExistingApplications(profile.id);
//       }
//     } catch (error) {
//       console.error('Error fetching job seeker profile:', error);
//     }
//   };

//   const checkExistingApplications = async (jobSeekerId) => {
//     try {
//       const response = await applicationsAPI.getByJobSeeker(jobSeekerId);
//       const applications = response.data || [];
//       setExistingApplications(applications);
      
//       // Check if user has already applied to this job
//       const alreadyApplied = applications.some(app => 
//         app.job?.id === parseInt(id) || app.job?.id === id
//       );
//       setHasAlreadyApplied(alreadyApplied);
      
//       if (alreadyApplied) {
//         console.log('User has already applied to this job');
//       }
//     } catch (error) {
//       console.error('Error checking existing applications:', error);
//     }
//   };

//   const handleApplyClick = () => {
//     if (!isAuthenticated) {
//       navigate('/login');
//       return;
//     }

//     if (user.role !== 'JOB_SEEKER') {
//       alert('Only job seekers can apply for jobs');
//       return;
//     }

//     if (!jobSeekerProfile) {
//       setError('Please complete your job seeker profile before applying for jobs.');
//       return;
//     }

//     if (hasAlreadyApplied) {
//       setError('You have already applied for this job. You cannot apply again.');
//       return;
//     }

//     setShowApplicationModal(true);
//   };

//   const submitApplication = async () => {
//     if (!jobSeekerProfile) {
//       setError('Job seeker profile not found. Please complete your profile.');
//       return;
//     }

//     if (hasAlreadyApplied) {
//       setError('You have already applied for this job.');
//       return;
//     }

//     setApplying(true);
//     try {
//       const applicationData = {
//         job: { id: job.id },
//         jobSeeker: { id: jobSeekerProfile.id },
//         coverLetter: coverLetter || `Application for ${job.title} position at ${job.companyName}`
//       };

//       await applicationsAPI.create(applicationData);
//       setApplicationSuccess(true);
//       setShowApplicationModal(false);
//       setCoverLetter('');
//       setHasAlreadyApplied(true); // Update state to prevent re-application
      
//       // Refresh applications list
//       checkExistingApplications(jobSeekerProfile.id);
//     } catch (error) {
//       console.error('Application error:', error);
//       const errorMessage = error.response?.data || 'Failed to apply for job. Please try again.';
      
//       // Handle duplicate application error from backend
//       if (errorMessage.includes('already applied') || errorMessage.includes('duplicate')) {
//         setHasAlreadyApplied(true);
//         setError('You have already applied for this job.');
//       } else {
//         setError(errorMessage);
//       }
//     } finally {
//       setApplying(false);
//     }
//   };

//   if (loading) {
//     return (
//       <Container className="my-5">
//         <div className="text-center">Loading job details...</div>
//       </Container>
//     );
//   }

//   if (!job) {
//     return (
//       <Container className="my-5">
//         <div className="text-center">Job not found</div>
//       </Container>
//     );
//   }

//   return (
//     <Container className="my-5">
//       {applicationSuccess && (
//         <Alert variant="success" className="mb-4">
//           <div className="d-flex align-items-center">
//             <i className="bi bi-check-circle-fill me-2 fs-4"></i>
//             <div>
//               <h5 className="mb-1">Application Submitted Successfully!</h5>
//               <p className="mb-0">Your application for {job.title} has been submitted to {job.companyName}.</p>
//             </div>
//           </div>
//         </Alert>
//       )}

//       {error && (
//         <Alert variant="danger" className="mb-4" dismissible onClose={() => setError('')}>
//           <div className="d-flex align-items-center">
//             <i className="bi bi-exclamation-triangle-fill me-2"></i>
//             <span>{error}</span>
//           </div>
//         </Alert>
//       )}

//       <Row>
//         <Col lg={8}>
//           <Card className="mb-4">
//             <Card.Body>
//               <div className="d-flex justify-content-between align-items-start mb-3">
//                 <div>
//                   <h1>{job.title}</h1>
//                   <h4 className="text-muted">{job.companyName}</h4>
//                 </div>
//                 <Badge bg="primary" className="fs-6">
//                   {job.jobType}
//                 </Badge>
//               </div>

//               <div className="mb-4">
//                 <p className="text-muted mb-2">
//                   <i className="bi bi-geo-alt"></i> {job.location}
//                 </p>
//                 <p className="mb-2">
//                   <strong>Salary:</strong> {job.salaryRange}
//                 </p>
//                 <p className="mb-2">
//                   <strong>Posted:</strong> {new Date(job.createdAt).toLocaleDateString()}
//                 </p>
//               </div>

//               <div className="mb-4">
//                 <h5>Job Description</h5>
//                 <p style={{ whiteSpace: 'pre-line' }}>{job.description}</p>
//               </div>

//               {job.requirements && (
//                 <div className="mb-4">
//                   <h5>Requirements</h5>
//                   <p style={{ whiteSpace: 'pre-line' }}>{job.requirements}</p>
//                 </div>
//               )}
//             </Card.Body>
//           </Card>
//         </Col>

//         <Col lg={4}>
//           <Card>
//             <Card.Body>
//               <h5>Apply for this Job</h5>
              
//               {hasAlreadyApplied ? (
//                 <Alert variant="info">
//                   <div className="text-center">
//                     <i className="bi bi-check-circle text-primary fs-1 mb-3 d-block"></i>
//                     <h6>Already Applied</h6>
//                     <p className="small text-muted mb-0">
//                       You have already submitted an application for this position.
//                     </p>
//                   </div>
//                 </Alert>
//               ) : isAuthenticated && user.role === 'JOB_SEEKER' ? (
//                 <>
//                   <p className="text-muted mb-3">
//                     Ready to apply for this position?
//                   </p>
//                   <Button
//                     variant="primary"
//                     size="lg"
//                     className="w-100"
//                     onClick={handleApplyClick}
//                     disabled={applying || applicationSuccess}
//                   >
//                     {applying ? 'Applying...' : 'Apply Now'}
//                   </Button>
                  
//                   {!jobSeekerProfile && (
//                     <Alert variant="warning" className="mt-3">
//                       <small>Please complete your profile to apply for jobs.</small>
//                     </Alert>
//                   )}
//                 </>
//               ) : isAuthenticated ? (
//                 <Alert variant="warning">
//                   Only job seekers can apply for jobs.
//                 </Alert>
//               ) : (
//                 <>
//                   <p className="text-muted mb-3">
//                     Please login as a job seeker to apply for this position.
//                   </p>
//                   <Button
//                     variant="primary"
//                     size="lg"
//                     className="w-100"
//                     onClick={() => navigate('/login')}
//                   >
//                     Login to Apply
//                   </Button>
//                 </>
//               )}
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>

//       {/* Application Modal */}
//       <Modal show={showApplicationModal} onHide={() => setShowApplicationModal(false)}>
//         <Modal.Header closeButton>
//           <Modal.Title>Apply for {job.title}</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           <Form.Group className="mb-3">
//             <Form.Label>Cover Letter (Optional)</Form.Label>
//             <Form.Control
//               as="textarea"
//               rows={4}
//               value={coverLetter}
//               onChange={(e) => setCoverLetter(e.target.value)}
//               placeholder="Tell the employer why you're a good fit for this position..."
//             />
//           </Form.Group>
//           <div className="text-muted small">
//             <strong>Applying as:</strong> {jobSeekerProfile?.fullName || 'Unknown'} ({user?.email})
//           </div>
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={() => setShowApplicationModal(false)}>
//             Cancel
//           </Button>
//           <Button 
//             variant="primary" 
//             onClick={submitApplication}
//             disabled={applying}
//           >
//             {applying ? 'Submitting...' : 'Submit Application'}
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </Container>
//   );
// };

// export default JobDetails;





import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Badge, Alert, Modal, Form } from 'react-bootstrap';
import { jobsAPI, applicationsAPI, jobSeekersAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  
  const [job, setJob] = useState(null);
  const [jobSeekerProfile, setJobSeekerProfile] = useState(null);
  const [existingApplications, setExistingApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [applying, setApplying] = useState(false);
  const [applicationSuccess, setApplicationSuccess] = useState(false);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [hasAlreadyApplied, setHasAlreadyApplied] = useState(false);

  useEffect(() => {
    fetchJobDetails();
    if (isAuthenticated && user?.role === 'JOB_SEEKER') {
      fetchJobSeekerProfile();
    }
  }, [id, user, isAuthenticated]);

  const fetchJobDetails = async () => {
    try {
      setLoading(true);
      const response = await jobsAPI.getById(id);
      setJob(response.data);
    } catch (error) {
      setError('Failed to load job details');
      console.error('Error fetching job:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchJobSeekerProfile = async () => {
    try {
      const response = await jobSeekersAPI.getByUserId(user.id);
      const profile = response.data;
      setJobSeekerProfile(profile);
      
      // If profile exists, check if user has already applied to this job
      if (profile) {
        checkExistingApplications(profile.id);
      }
    } catch (error) {
      console.error('Error fetching job seeker profile:', error);
    }
  };

  const checkExistingApplications = async (jobSeekerId) => {
    try {
      const response = await applicationsAPI.getByJobSeeker(jobSeekerId);
      const applications = response.data || [];
      setExistingApplications(applications);
      
      // Check if user has already applied to this job
      const alreadyApplied = applications.some(app => 
        app.job?.id === parseInt(id) || app.job?.id === id
      );
      setHasAlreadyApplied(alreadyApplied);
      
      if (alreadyApplied) {
        console.log('User has already applied to this job');
      }
    } catch (error) {
      console.error('Error checking existing applications:', error);
    }
  };

  const handleApplyClick = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (user.role !== 'JOB_SEEKER') {
      alert('Only job seekers can apply for jobs');
      return;
    }

    if (!jobSeekerProfile) {
      setError('Please complete your job seeker profile before applying for jobs.');
      return;
    }

    if (hasAlreadyApplied) {
      setError('You have already applied for this job. You cannot apply again.');
      return;
    }

    setShowApplicationModal(true);
  };

  const submitApplication = async () => {
    if (!jobSeekerProfile) {
      setError('Job seeker profile not found. Please complete your profile.');
      return;
    }

    if (hasAlreadyApplied) {
      setError('You have already applied for this job.');
      return;
    }

    setApplying(true);
    try {
      const applicationData = {
        job: { id: job.id },
        jobSeeker: { id: jobSeekerProfile.id },
        coverLetter: coverLetter || `Application for ${job.title} position at ${job.companyName}`
      };

      await applicationsAPI.create(applicationData);
      setApplicationSuccess(true);
      setShowApplicationModal(false);
      setCoverLetter('');
      setHasAlreadyApplied(true); // Update state to prevent re-application
      
      // Refresh applications list
      checkExistingApplications(jobSeekerProfile.id);
    } catch (error) {
      console.error('Application error:', error);
      
      // Safe error message handling
      let errorMessage = 'Failed to apply for job. Please try again.';
      
      if (error.response?.data) {
        // Handle different types of error responses
        if (typeof error.response.data === 'string') {
          errorMessage = error.response.data;
        } else if (typeof error.response.data === 'object') {
          errorMessage = error.response.data.message || 
                        error.response.data.error || 
                        JSON.stringify(error.response.data);
        }
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      // Convert errorMessage to string for safe comparison
      const errorMessageString = String(errorMessage).toLowerCase();
      
      // Handle duplicate application error from backend
      if (errorMessageString.includes('already applied') || 
          errorMessageString.includes('duplicate') ||
          errorMessageString.includes('already exists')) {
        setHasAlreadyApplied(true);
        setError('You have already applied for this job.');
      } else {
        setError(errorMessage);
      }
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <Container className="my-5">
        <div className="text-center">Loading job details...</div>
      </Container>
    );
  }

  if (!job) {
    return (
      <Container className="my-5">
        <div className="text-center">Job not found</div>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      {applicationSuccess && (
        <Alert variant="success" className="mb-4">
          <div className="d-flex align-items-center">
            <i className="bi bi-check-circle-fill me-2 fs-4"></i>
            <div>
              <h5 className="mb-1">Application Submitted Successfully!</h5>
              <p className="mb-0">Your application for {job.title} has been submitted to {job.companyName}.</p>
            </div>
          </div>
        </Alert>
      )}

      {error && (
        <Alert variant="danger" className="mb-4" dismissible onClose={() => setError('')}>
          <div className="d-flex align-items-center">
            <i className="bi bi-exclamation-triangle-fill me-2"></i>
            <span>{error}</span>
          </div>
        </Alert>
      )}

      <Row>
        <Col lg={8}>
          <Card className="mb-4">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div>
                  <h1>{job.title}</h1>
                  <h4 className="text-muted">{job.companyName}</h4>
                </div>
                <Badge bg="primary" className="fs-6">
                  {job.jobType}
                </Badge>
              </div>

              <div className="mb-4">
                <p className="text-muted mb-2">
                  <i className="bi bi-geo-alt"></i> {job.location}
                </p>
                <p className="mb-2">
                  <strong>Salary:</strong> {job.salaryRange}
                </p>
                <p className="mb-2">
                  <strong>Posted:</strong> {new Date(job.createdAt).toLocaleDateString()}
                </p>
              </div>

              <div className="mb-4">
                <h5>Job Description</h5>
                <p style={{ whiteSpace: 'pre-line' }}>{job.description}</p>
              </div>

              {job.requirements && (
                <div className="mb-4">
                  <h5>Requirements</h5>
                  <p style={{ whiteSpace: 'pre-line' }}>{job.requirements}</p>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card>
            <Card.Body>
              <h5>Apply for this Job</h5>
              
              {hasAlreadyApplied ? (
                <Alert variant="info">
                  <div className="text-center">
                    <i className="bi bi-check-circle text-primary fs-1 mb-3 d-block"></i>
                    <h6>Already Applied</h6>
                    <p className="small text-muted mb-0">
                      You have already submitted an application for this position.
                    </p>
                  </div>
                </Alert>
              ) : isAuthenticated && user.role === 'JOB_SEEKER' ? (
                <>
                  <p className="text-muted mb-3">
                    Ready to apply for this position?
                  </p>
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-100"
                    onClick={handleApplyClick}
                    disabled={applying || applicationSuccess}
                  >
                    {applying ? 'Applying...' : 'Apply Now'}
                  </Button>
                  
                  {!jobSeekerProfile && (
                    <Alert variant="warning" className="mt-3">
                      <small>Please complete your profile to apply for jobs.</small>
                    </Alert>
                  )}
                </>
              ) : isAuthenticated ? (
                <Alert variant="warning">
                  Only job seekers can apply for jobs.
                </Alert>
              ) : (
                <>
                  <p className="text-muted mb-3">
                    Please login as a job seeker to apply for this position.
                  </p>
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-100"
                    onClick={() => navigate('/login')}
                  >
                    Login to Apply
                  </Button>
                </>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Application Modal */}
      <Modal show={showApplicationModal} onHide={() => setShowApplicationModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Apply for {job.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-3">
            <Form.Label>Cover Letter (Optional)</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
              placeholder="Tell the employer why you're a good fit for this position..."
            />
          </Form.Group>
          <div className="text-muted small">
            <strong>Applying as:</strong> {jobSeekerProfile?.fullName || 'Unknown'} ({user?.email})
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowApplicationModal(false)}>
            Cancel
          </Button>
          <Button 
            variant="primary" 
            onClick={submitApplication}
            disabled={applying}
          >
            {applying ? 'Submitting...' : 'Submit Application'}
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default JobDetails;