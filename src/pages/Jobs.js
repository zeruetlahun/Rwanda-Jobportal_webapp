

import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Form, InputGroup, Button, Alert, Spinner } from 'react-bootstrap';
import JobCard from '../components/JobCard';
import { jobsAPI, jobSeekersAPI, applicationsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [existingApplications, setExistingApplications] = useState([]);
  const { user, isAuthenticated } = useAuth();

  useEffect(() => {
    fetchJobs();
    if (isAuthenticated && user?.role === 'JOB_SEEKER') {
      fetchExistingApplications();
    }
  }, [isAuthenticated, user]);

  useEffect(() => {
    // Ensure jobs is always an array before filtering
    if (Array.isArray(jobs)) {
      const filtered = jobs.filter(job => {
        if (!job || typeof job !== 'object') return false;
        
        const title = job.title || '';
        const company = job.companyName || '';
        const location = job.location || '';
        
        return (
          title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          company.toLowerCase().includes(searchTerm.toLowerCase()) ||
          location.toLowerCase().includes(searchTerm.toLowerCase())
        );
      });
      setFilteredJobs(filtered);
    } else {
      setFilteredJobs([]);
    }
  }, [searchTerm, jobs]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await jobsAPI.getActive();
      
      console.log('API Response:', response); // Debug log
      
      // Handle different response formats
      if (response && response.data) {
        if (Array.isArray(response.data)) {
          setJobs(response.data);
          setFilteredJobs(response.data);
        } else if (response.data.duplicate !== undefined) {
          // Handle error object from backend
          throw new Error(response.data.message || 'Duplicate job found');
        } else {
          // Handle unexpected format
          throw new Error('Unexpected response format from server');
        }
      } else {
        throw new Error('No data received from server');
      }
    } catch (error) {
      console.error('Error fetching jobs:', error);
      const errorMessage = error.response?.data?.message || 
                          error.message || 
                          'Failed to load jobs. Please try again.';
      setError(errorMessage);
      setJobs([]);
      setFilteredJobs([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchExistingApplications = async () => {
    if (!isAuthenticated || user?.role !== 'JOB_SEEKER') {
      return;
    }

    try {
      // First get the job seeker profile
      const profileResponse = await jobSeekersAPI.getByUserId(user.id);
      if (profileResponse.data) {
        // Then get their applications
        const applicationsResponse = await applicationsAPI.getByJobSeeker(profileResponse.data.id);
        
        // Ensure applications is always an array
        const applications = Array.isArray(applicationsResponse.data) 
          ? applicationsResponse.data 
          : [];
        setExistingApplications(applications);
      }
    } catch (error) {
      console.error('Error fetching existing applications:', error);
      setExistingApplications([]); // Set to empty array on error
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Search is handled by useEffect
  };

  const handleJobTypeFilter = (e) => {
    const selectedType = e.target.value;
    if (selectedType === 'All Job Types') {
      setFilteredJobs(jobs);
    } else {
      const filtered = jobs.filter(job => {
        if (!job || !job.jobType) return false;
        const jobType = job.jobType.toLowerCase();
        const selected = selectedType.toLowerCase().replace(' ', '_');
        return jobType === selected;
      });
      setFilteredJobs(filtered);
    }
  };

  const clearSearch = () => {
    setSearchTerm('');
  };

  // Safe function to check if user has applied to a job
  const hasUserApplied = (jobId) => {
    // Ensure existingApplications is an array before using .some()
    if (!Array.isArray(existingApplications)) {
      return false;
    }
    
    return existingApplications.some(app => {
      // Safe access to app.job.id
      const appJobId = app?.job?.id;
      return appJobId === jobId || appJobId === parseInt(jobId);
    });
  };

  // Safe rendering function for jobs
  const renderJobs = () => {
    if (!Array.isArray(filteredJobs)) {
      return (
        <Col>
          <div className="text-center py-5">
            <Alert variant="warning">
              <h5>Data format error</h5>
              <p>Unable to display jobs due to data format issues.</p>
              <Button onClick={fetchJobs} variant="outline-warning">
                Retry
              </Button>
            </Alert>
          </div>
        </Col>
      );
    }

    if (filteredJobs.length === 0) {
      return (
        <Col>
          <div className="text-center py-5">
            <i className="bi bi-search fs-1 text-muted mb-3"></i>
            <h4>No jobs found</h4>
            <p className="text-muted mb-4">
              {searchTerm 
                ? `No jobs found for "${searchTerm}". Try adjusting your search criteria.`
                : 'No jobs available at the moment. Please check back later.'
              }
            </p>
            {searchTerm && (
              <Button 
                variant="outline-primary" 
                onClick={clearSearch}
              >
                Clear Search
              </Button>
            )}
          </div>
        </Col>
      );
    }

    return filteredJobs.map(job => {
      // Validate job object before rendering
      if (!job || typeof job !== 'object' || !job.id) {
        console.warn('Invalid job object:', job);
        return null; // Skip invalid jobs
      }
      
      // Safe check if user has applied to this job
      const hasApplied = hasUserApplied(job.id);
      
      return (
        <Col key={job.id} lg={4} md={6} className="mb-4">
          <JobCard job={job} hasApplied={hasApplied} />
        </Col>
      );
    }).filter(Boolean); // Remove null values
  };

  if (loading) {
    return (
      <Container className="my-5">
        <div className="text-center">
          <Spinner animation="border" role="status" className="mb-3">
            <span className="visually-hidden">Loading jobs...</span>
          </Spinner>
          <p>Loading jobs...</p>
        </div>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <Row className="mb-4">
        <Col>
          <h1>Available Jobs</h1>
          <p className="text-muted">
            Discover opportunities that match your skills and interests
          </p>
        </Col>
      </Row>

      {/* Search and Filter Section */}
      <Row className="mb-4">
        <Col md={8}>
          <Form onSubmit={handleSearch}>
            <InputGroup>
              <Form.Control
                type="text"
                placeholder="Search jobs by title, company, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Button variant="primary" type="submit">
                Search
              </Button>
            </InputGroup>
          </Form>
        </Col>
        <Col md={4}>
          <Form.Select onChange={handleJobTypeFilter}>
            <option>All Job Types</option>
            <option value="FULL_TIME">Full Time</option>
            <option value="PART_TIME">Part Time</option>
            <option value="CONTRACT">Contract</option>
            <option value="REMOTE">Remote</option>
            <option value="FREELANCE">Freelance</option>
            <option value="INTERNSHIP">Internship</option>
          </Form.Select>
        </Col>
      </Row>

      {/* Error Message */}
      {error && (
        <Row className="mb-4">
          <Col>
            <Alert variant="danger">
              <Alert.Heading>Unable to Load Jobs</Alert.Heading>
              <p>{error}</p>
              <hr />
              <div className="d-flex justify-content-end">
                <Button onClick={fetchJobs} variant="outline-danger">
                  Try Again
                </Button>
              </div>
            </Alert>
          </Col>
        </Row>
      )}

      {/* Jobs Count */}
      {!error && Array.isArray(filteredJobs) && filteredJobs.length > 0 && (
        <Row className="mb-3">
          <Col>
            <p className="text-muted">
              Showing {filteredJobs.length} of {jobs.length} jobs
              {searchTerm && ` for "${searchTerm}"`}
            </p>
          </Col>
        </Row>
      )}

      {/* Debug Info - Remove in production */}
      {process.env.NODE_ENV === 'development' && (
        <Row className="mb-3">
          <Col>
            <details>
              <summary className="text-muted small">Debug Info</summary>
              <pre className="small text-muted mt-2">
                Jobs: {jobs.length} | Filtered: {filteredJobs.length} | 
                Applications: {Array.isArray(existingApplications) ? existingApplications.length : 'invalid'} | 
                Error: {error || 'none'}
              </pre>
            </details>
          </Col>
        </Row>
      )}

      {/* Jobs Grid */}
      <Row>
        {renderJobs()}
      </Row>
    </Container>
  );
};

export default Jobs;