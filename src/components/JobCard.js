 

// import React from 'react';
// import { Card, Button, Badge } from 'react-bootstrap';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// const JobCard = ({ job }) => {
//   const navigate = useNavigate();
//   const { isAuthenticated, user } = useAuth();

//   // Validate job object first
//   if (!job || typeof job !== 'object') {
//     console.error('Invalid job object provided to JobCard:', job);
//     return (
//       <Card className="job-card h-100">
//         <Card.Body className="text-center text-muted">
//           <i className="bi bi-exclamation-triangle fs-1 mb-3"></i>
//           <p>Unable to display job information</p>
//         </Card.Body>
//       </Card>
//     );
//   }

//   // Safe data access with fallbacks
//   const jobTitle = job.title || 'Unknown Job';
//   const companyName = job.companyName || 'Unknown Company';
//   const location = job.location || 'Location not specified';
//   const jobType = job.jobType || 'UNKNOWN';
//   const salaryRange = job.salaryRange || 'Salary not specified';
//   const description = job.description || 'No description available';
//   const createdAt = job.createdAt || new Date().toISOString();

//   const handleViewDetails = () => {
//     if (job.id) {
//       navigate(`/jobs/${job.id}`);
//     }
//   };

//   const handleApply = () => {
//     if (!isAuthenticated) {
//       navigate('/login');
//       return;
//     }
//     if (user?.role !== 'JOB_SEEKER') {
//       alert('Only job seekers can apply for jobs');
//       return;
//     }
//     if (job.id) {
//       navigate(`/jobs/${job.id}`); // Navigate to job details to apply
//     }
//   };

//   const formatJobType = (type) => {
//     if (typeof type !== 'string') return 'Unknown';
//     return type.replace('_', ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
//   };

//   return (
//     <Card className="job-card h-100">
//       <Card.Body className="d-flex flex-column">
//         <div className="d-flex justify-content-between align-items-start mb-2">
//           <Card.Title className="h5">{jobTitle}</Card.Title>
//           <Badge bg="success">{formatJobType(jobType)}</Badge>
//         </div>
//         <Card.Subtitle className="mb-2 text-muted">
//           {companyName}
//         </Card.Subtitle>
//         <Card.Text className="text-muted mb-2">
//           <i className="bi bi-geo-alt"></i> {location}
//         </Card.Text>
//         <Card.Text className="mb-2">
//           <strong>Salary:</strong> {salaryRange}
//         </Card.Text>
//         <Card.Text className="flex-grow-1 text-truncate">
//           {description}
//         </Card.Text>
//         <div className="mt-auto">
//           <small className="text-muted">
//             Posted: {new Date(createdAt).toLocaleDateString()}
//           </small>
//         </div>
//       </Card.Body>
//       <Card.Footer>
//         <div className="d-flex gap-2">
//           <Button variant="outline-primary" size="sm" onClick={handleViewDetails}>
//             View Details
//           </Button>
//           {isAuthenticated && user?.role === 'JOB_SEEKER' && (
//             <Button variant="primary" size="sm" onClick={handleApply}>
//               Apply Now
//             </Button>
//           )}
//         </div>
//       </Card.Footer>
//     </Card>
//   );
// };

// export default JobCard;


import React from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const JobCard = ({ job, hasApplied = false }) => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  // Validate job object first
  if (!job || typeof job !== 'object') {
    console.error('Invalid job object provided to JobCard:', job);
    return (
      <Card className="job-card h-100">
        <Card.Body className="text-center text-muted">
          <i className="bi bi-exclamation-triangle fs-1 mb-3"></i>
          <p>Unable to display job information</p>
        </Card.Body>
      </Card>
    );
  }

  // Safe data access with fallbacks
  const jobTitle = job.title || 'Unknown Job';
  const companyName = job.companyName || 'Unknown Company';
  const location = job.location || 'Location not specified';
  const jobType = job.jobType || 'UNKNOWN';
  const salaryRange = job.salaryRange || 'Salary not specified';
  const description = job.description || 'No description available';
  const createdAt = job.createdAt || new Date().toISOString();

  const handleViewDetails = () => {
    if (job.id) {
      navigate(`/jobs/${job.id}`);
    }
  };

  const handleApply = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (user?.role !== 'JOB_SEEKER') {
      alert('Only job seekers can apply for jobs');
      return;
    }
    if (job.id) {
      navigate(`/jobs/${job.id}`); // Navigate to job details to apply
    }
  };

  const formatJobType = (type) => {
    if (typeof type !== 'string') return 'Unknown';
    return type.replace('_', ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase());
  };

  return (
    <Card className="job-card h-100">
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <Card.Title className="h5">{jobTitle}</Card.Title>
          <div>
            <Badge bg="success" className="me-1">{formatJobType(jobType)}</Badge>
            {hasApplied && (
              <Badge bg="info" title="You have already applied for this job">
                Applied
              </Badge>
            )}
          </div>
        </div>
        <Card.Subtitle className="mb-2 text-muted">
          {companyName}
        </Card.Subtitle>
        <Card.Text className="text-muted mb-2">
          <i className="bi bi-geo-alt"></i> {location}
        </Card.Text>
        <Card.Text className="mb-2">
          <strong>Salary:</strong> {salaryRange}
        </Card.Text>
        <Card.Text className="flex-grow-1 text-truncate">
          {description}
        </Card.Text>
        <div className="mt-auto">
          <small className="text-muted">
            Posted: {new Date(createdAt).toLocaleDateString()}
          </small>
        </div>
      </Card.Body>
      <Card.Footer>
        <div className="d-flex gap-2">
          <Button variant="outline-primary" size="sm" onClick={handleViewDetails}>
            View Details
          </Button>
          {isAuthenticated && user?.role === 'JOB_SEEKER' && !hasApplied && (
            <Button variant="primary" size="sm" onClick={handleApply}>
              Apply Now
            </Button>
          )}
          {hasApplied && (
            <Button variant="success" size="sm" disabled>
              Already Applied
            </Button>
          )}
        </div>
      </Card.Footer>
    </Card>
  );
};

export default JobCard;