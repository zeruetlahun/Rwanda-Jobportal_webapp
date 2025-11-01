import React, { useState, useEffect } from 'react';
import { Form, Row, Col, Button, Accordion, Badge } from 'react-bootstrap';
import { debounce } from '../utils/helpers';

const AdvancedSearch = ({ onSearch, initialFilters = {} }) => {
  const [filters, setFilters] = useState({
    keyword: '',
    location: '',
    jobType: [],
    salaryRange: '',
    experienceLevel: [],
    remote: false,
    postedWithin: '',
    ...initialFilters
  });

  const jobTypes = [
    'FULL_TIME', 'PART_TIME', 'CONTRACT', 'FREELANCE', 'INTERNSHIP', 'REMOTE'
  ];

  const experienceLevels = [
    'ENTRY', 'JUNIOR', 'MID', 'SENIOR', 'LEAD', 'EXECUTIVE'
  ];

  const salaryRanges = [
    'Under $30,000',
    '$30,000 - $50,000',
    '$50,000 - $80,000',
    '$80,000 - $100,000',
    '$100,000 - $150,000',
    'Over $150,000'
  ];

  const postedWithinOptions = [
    '1', '3', '7', '30' // days
  ];

  // Debounced search to avoid too many API calls
  const debouncedSearch = debounce((searchFilters) => {
    onSearch(searchFilters);
  }, 500);

  useEffect(() => {
    debouncedSearch(filters);
  }, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleArrayFilterChange = (key, value, checked) => {
    setFilters(prev => {
      const currentArray = prev[key] || [];
      const newArray = checked
        ? [...currentArray, value]
        : currentArray.filter(item => item !== value);
      
      return {
        ...prev,
        [key]: newArray
      };
    });
  };

  const clearFilters = () => {
    setFilters({
      keyword: '',
      location: '',
      jobType: [],
      salaryRange: '',
      experienceLevel: [],
      remote: false,
      postedWithin: ''
    });
  };

  const activeFilterCount = Object.values(filters).filter(value => 
    value && (Array.isArray(value) ? value.length > 0 : value !== '')
  ).length;

  return (
    <div className="advanced-search bg-light rounded p-3 mb-4">
      <Row className="g-2">
        <Col md={4}>
          <Form.Group>
            <Form.Label className="small fw-bold">Keywords</Form.Label>
            <Form.Control
              type="text"
              placeholder="Job title, skills, or company"
              value={filters.keyword}
              onChange={(e) => handleFilterChange('keyword', e.target.value)}
            />
          </Form.Group>
        </Col>

        <Col md={3}>
          <Form.Group>
            <Form.Label className="small fw-bold">Location</Form.Label>
            <Form.Control
              type="text"
              placeholder="City, state, or remote"
              value={filters.location}
              onChange={(e) => handleFilterChange('location', e.target.value)}
            />
          </Form.Group>
        </Col>

        <Col md={3}>
          <Form.Group>
            <Form.Label className="small fw-bold">Salary Range</Form.Label>
            <Form.Select
              value={filters.salaryRange}
              onChange={(e) => handleFilterChange('salaryRange', e.target.value)}
            >
              <option value="">Any salary</option>
              {salaryRanges.map(range => (
                <option key={range} value={range}>{range}</option>
              ))}
            </Form.Select>
          </Form.Group>
        </Col>

        <Col md={2}>
          <Form.Group>
            <Form.Label className="small fw-bold">&nbsp;</Form.Label>
            <div className="d-grid">
              <Button 
                variant="outline-secondary" 
                onClick={clearFilters}
                disabled={activeFilterCount === 0}
              >
                Clear
                {activeFilterCount > 0 && (
                  <Badge bg="primary" className="ms-1">
                    {activeFilterCount}
                  </Badge>
                )}
              </Button>
            </div>
          </Form.Group>
        </Col>
      </Row>

      <Accordion className="mt-3">
        <Accordion.Item event="0">
          <Accordion.Header>
            <span className="small fw-bold">More Filters</span>
          </Accordion.Header>
          <Accordion.Body>
            <Row className="g-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="small fw-bold">Job Type</Form.Label>
                  <div className="d-flex flex-wrap gap-2">
                    {jobTypes.map(type => (
                      <Form.Check
                        key={type}
                        type="checkbox"
                        id={`job-type-${type}`}
                        label={type.replace('_', ' ')}
                        checked={filters.jobType.includes(type)}
                        onChange={(e) => handleArrayFilterChange('jobType', type, e.target.checked)}
                      />
                    ))}
                  </div>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label className="small fw-bold">Experience Level</Form.Label>
                  <div className="d-flex flex-wrap gap-2">
                    {experienceLevels.map(level => (
                      <Form.Check
                        key={level}
                        type="checkbox"
                        id={`exp-${level}`}
                        label={level}
                        checked={filters.experienceLevel.includes(level)}
                        onChange={(e) => handleArrayFilterChange('experienceLevel', level, e.target.checked)}
                      />
                    ))}
                  </div>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label className="small fw-bold">Posted Within</Form.Label>
                  <Form.Select
                    value={filters.postedWithin}
                    onChange={(e) => handleFilterChange('postedWithin', e.target.value)}
                  >
                    <option value="">Any time</option>
                    {postedWithinOptions.map(days => (
                      <option key={days} value={days}>
                        Last {days} day{days !== '1' ? 's' : ''}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Check
                    type="checkbox"
                    id="remote-only"
                    label="Remote jobs only"
                    checked={filters.remote}
                    onChange={(e) => handleFilterChange('remote', e.target.checked)}
                  />
                </Form.Group>
              </Col>
            </Row>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>

      {/* Active filters display */}
      {activeFilterCount > 0 && (
        <div className="mt-3">
          <div className="small fw-bold mb-2">Active Filters:</div>
          <div className="d-flex flex-wrap gap-2">
            {filters.keyword && (
              <Badge bg="primary" className="d-flex align-items-center">
                Keyword: {filters.keyword}
                <button 
                  className="btn-close btn-close-white ms-1" 
                  style={{ fontSize: '0.6em' }}
                  onClick={() => handleFilterChange('keyword', '')}
                ></button>
              </Badge>
            )}
            
            {filters.jobType.map(type => (
              <Badge key={type} bg="secondary" className="d-flex align-items-center">
                {type.replace('_', ' ')}
                <button 
                  className="btn-close btn-close-white ms-1" 
                  style={{ fontSize: '0.6em' }}
                  onClick={() => handleArrayFilterChange('jobType', type, false)}
                ></button>
              </Badge>
            ))}
            
            {/* Add more active filter badges... */}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdvancedSearch;