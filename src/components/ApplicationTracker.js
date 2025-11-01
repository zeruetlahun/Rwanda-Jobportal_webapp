import React, { useState, useMemo } from 'react';
import { Card, Row, Col, ProgressBar, Badge, Table, Button } from 'react-bootstrap';

const ApplicationTracker = ({ applications = [] }) => {
  const [timeFilter, setTimeFilter] = useState('all'); // 'week', 'month', 'all'

  // Helper function to safely parse dates
  const safeDateParse = (dateString) => {
    if (!dateString) return null;
    try {
      const date = new Date(dateString);
      return isNaN(date.getTime()) ? null : date;
    } catch (error) {
      return null;
    }
  };

  // Calculate application statistics
  const stats = useMemo(() => {
    const validApplications = Array.isArray(applications) ? applications : [];
    
    const totalApplications = validApplications.length;
    const pendingApplications = validApplications.filter(app => 
      String(app.status).toUpperCase() === 'PENDING'
    ).length;
    const acceptedApplications = validApplications.filter(app => 
      String(app.status).toUpperCase() === 'ACCEPTED'
    ).length;
    const rejectedApplications = validApplications.filter(app => 
      String(app.status).toUpperCase() === 'REJECTED'
    ).length;
    const reviewedApplications = validApplications.filter(app => 
      String(app.status).toUpperCase() === 'REVIEWED'
    ).length;

    const successRate = totalApplications > 0 ? 
      Math.round((acceptedApplications / totalApplications) * 100) : 0;

    // Filter by time with safe date parsing
    const now = new Date();
    const filteredApplications = validApplications.filter(app => {
      if (timeFilter === 'all') return true;
      
      const appliedDate = safeDateParse(app.createdAt || app.appliedDate);
      if (!appliedDate) return false;
      
      const diffTime = Math.abs(now - appliedDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (timeFilter === 'week') return diffDays <= 7;
      if (timeFilter === 'month') return diffDays <= 30;
      return true;
    });

    // Application trends (last 7 days) with safe date generation
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - i);
      // Use local date string instead of ISO string to avoid timezone issues
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    }).reverse();

    const dailyApplications = last7Days.map(date => {
      const count = validApplications.filter(app => {
        const appDate = safeDateParse(app.createdAt || app.appliedDate);
        if (!appDate) return false;
        
        const appYear = appDate.getFullYear();
        const appMonth = String(appDate.getMonth() + 1).padStart(2, '0');
        const appDay = String(appDate.getDate()).padStart(2, '0');
        const appDateString = `${appYear}-${appMonth}-${appDay}`;
        
        return appDateString === date;
      }).length;
      return { date, count };
    });

    return {
      totalApplications,
      pendingApplications,
      acceptedApplications,
      rejectedApplications,
      reviewedApplications,
      successRate,
      filteredApplications,
      dailyApplications
    };
  }, [applications, timeFilter]);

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
      case 'PENDING': return 'Under Review';
      case 'ACCEPTED': return 'Accepted';
      case 'REJECTED': return 'Not Selected';
      case 'REVIEWED': return 'Reviewed';
      default: return status;
    }
  };

  const formatDate = (dateString) => {
    const date = safeDateParse(dateString);
    if (!date) return 'N/A';
    
    try {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      });
    } catch (error) {
      return 'Invalid Date';
    }
  };

  // Helper function to calculate average response time with safe date handling
  const calculateAverageResponseTime = (apps) => {
    const validApplications = Array.isArray(apps) ? apps : [];
    const respondedApplications = validApplications.filter(app => {
      const status = String(app.status).toUpperCase();
      if (status === 'PENDING') return false;
      
      const appliedDate = safeDateParse(app.createdAt);
      const responseDate = safeDateParse(app.updatedAt);
      return appliedDate && responseDate;
    });

    if (respondedApplications.length === 0) return 'N/A';

    const totalResponseTime = respondedApplications.reduce((total, app) => {
      const appliedDate = safeDateParse(app.createdAt);
      const responseDate = safeDateParse(app.updatedAt);
      
      if (!appliedDate || !responseDate) return total;
      
      const responseTime = Math.ceil((responseDate - appliedDate) / (1000 * 60 * 60 * 24));
      return total + Math.max(0, responseTime); // Ensure positive response time
    }, 0);

    return Math.round(totalResponseTime / respondedApplications.length);
  };

  // Safe sorting function for applications
  const getSortedApplications = (apps) => {
    return apps
      .filter(app => {
        const date = safeDateParse(app.createdAt || app.appliedDate);
        return date !== null;
      })
      .sort((a, b) => {
        const dateA = safeDateParse(a.createdAt || a.appliedDate);
        const dateB = safeDateParse(b.createdAt || b.appliedDate);
        return (dateB || 0) - (dateA || 0);
      })
      .slice(0, 5);
  };

  if (!Array.isArray(applications) || applications.length === 0) {
    return (
      <Card className="border-0 shadow-sm">
        <Card.Body className="text-center py-5">
          <i className="bi bi-graph-up fs-1 text-muted mb-3"></i>
          <h5 className="text-muted">No Application Data</h5>
          <p className="text-muted">Application tracking will appear here once you start applying to jobs.</p>
        </Card.Body>
      </Card>
    );
  }

  return (
    <div className="application-tracker">
      {/* Header with Filters */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5 className="mb-0">Application Analytics</h5>
        <div className="d-flex gap-2">
          <Button
            variant={timeFilter === 'week' ? 'primary' : 'outline-primary'}
            size="sm"
            onClick={() => setTimeFilter('week')}
          >
            This Week
          </Button>
          <Button
            variant={timeFilter === 'month' ? 'primary' : 'outline-primary'}
            size="sm"
            onClick={() => setTimeFilter('month')}
          >
            This Month
          </Button>
          <Button
            variant={timeFilter === 'all' ? 'primary' : 'outline-primary'}
            size="sm"
            onClick={() => setTimeFilter('all')}
          >
            All Time
          </Button>
        </div>
      </div>

      <Row className="g-3 mb-4">
        {/* Success Rate Card */}
        <Col lg={3} md={6}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body className="text-center">
              <div className="text-primary mb-2">
                <i className="bi bi-trophy fs-2"></i>
              </div>
              <h3 className="text-primary">{stats.successRate}%</h3>
              <p className="text-muted mb-0">Success Rate</p>
              <small className="text-muted">
                {stats.acceptedApplications} of {stats.totalApplications} applications
              </small>
            </Card.Body>
          </Card>
        </Col>

        {/* Applications Sent Card */}
        <Col lg={3} md={6}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body className="text-center">
              <div className="text-info mb-2">
                <i className="bi bi-send fs-2"></i>
              </div>
              <h3 className="text-info">{stats.filteredApplications.length}</h3>
              <p className="text-muted mb-0">Applications Sent</p>
              <small className="text-muted">
                {timeFilter === 'all' ? 'Total' : `This ${timeFilter}`}
              </small>
            </Card.Body>
          </Card>
        </Col>

        {/* Response Rate Card */}
        <Col lg={3} md={6}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body className="text-center">
              <div className="text-success mb-2">
                <i className="bi bi-reply fs-2"></i>
              </div>
              <h3 className="text-success">
                {stats.totalApplications > 0 
                  ? Math.round(((stats.reviewedApplications + stats.acceptedApplications + stats.rejectedApplications) / stats.totalApplications) * 100)
                  : 0
                }%
              </h3>
              <p className="text-muted mb-0">Response Rate</p>
              <small className="text-muted">
                Employers responded to
              </small>
            </Card.Body>
          </Card>
        </Col>

        {/* Avg Response Time Card */}
        <Col lg={3} md={6}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body className="text-center">
              <div className="text-warning mb-2">
                <i className="bi bi-clock fs-2"></i>
              </div>
              <h3 className="text-warning">
                {calculateAverageResponseTime(applications)}
              </h3>
              <p className="text-muted mb-0">Avg. Response Days</p>
              <small className="text-muted">
                Based on responded applications
              </small>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Status Distribution */}
      <Row className="g-3 mb-4">
        <Col lg={6}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body>
              <h6 className="mb-3">Application Status Distribution</h6>
              <div className="space-y-3">
                {/* Pending */}
                <div className="d-flex justify-content-between align-items-center">
                  <div className="d-flex align-items-center">
                    <Badge bg="warning" className="me-2">P</Badge>
                    <span className="small">Under Review</span>
                  </div>
                  <div className="d-flex align-items-center">
                    <span className="small text-muted me-2">{stats.pendingApplications}</span>
                    <div style={{ width: '100px' }}>
                      <ProgressBar 
                        now={stats.totalApplications > 0 ? (stats.pendingApplications / stats.totalApplications) * 100 : 0}
                        variant="warning"
                        style={{ height: '6px' }}
                      />
                    </div>
                  </div>
                </div>

                {/* Reviewed */}
                <div className="d-flex justify-content-between align-items-center">
                  <div className="d-flex align-items-center">
                    <Badge bg="info" className="me-2">R</Badge>
                    <span className="small">Reviewed</span>
                  </div>
                  <div className="d-flex align-items-center">
                    <span className="small text-muted me-2">{stats.reviewedApplications}</span>
                    <div style={{ width: '100px' }}>
                      <ProgressBar 
                        now={stats.totalApplications > 0 ? (stats.reviewedApplications / stats.totalApplications) * 100 : 0}
                        variant="info"
                        style={{ height: '6px' }}
                      />
                    </div>
                  </div>
                </div>

                {/* Accepted */}
                <div className="d-flex justify-content-between align-items-center">
                  <div className="d-flex align-items-center">
                    <Badge bg="success" className="me-2">A</Badge>
                    <span className="small">Accepted</span>
                  </div>
                  <div className="d-flex align-items-center">
                    <span className="small text-muted me-2">{stats.acceptedApplications}</span>
                    <div style={{ width: '100px' }}>
                      <ProgressBar 
                        now={stats.totalApplications > 0 ? (stats.acceptedApplications / stats.totalApplications) * 100 : 0}
                        variant="success"
                        style={{ height: '6px' }}
                      />
                    </div>
                  </div>
                </div>

                {/* Rejected */}
                <div className="d-flex justify-content-between align-items-center">
                  <div className="d-flex align-items-center">
                    <Badge bg="danger" className="me-2">N</Badge>
                    <span className="small">Not Selected</span>
                  </div>
                  <div className="d-flex align-items-center">
                    <span className="small text-muted me-2">{stats.rejectedApplications}</span>
                    <div style={{ width: '100px' }}>
                      <ProgressBar 
                        now={stats.totalApplications > 0 ? (stats.rejectedApplications / stats.totalApplications) * 100 : 0}
                        variant="danger"
                        style={{ height: '6px' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Recent Activity */}
        <Col lg={6}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Body>
              <h6 className="mb-3">Recent Application Activity</h6>
              {stats.filteredApplications.length === 0 ? (
                <div className="text-center py-3">
                  <p className="text-muted small">No applications in selected period</p>
                </div>
              ) : (
                <div style={{ maxHeight: '200px', overflowY: 'auto' }}>
                  {getSortedApplications(stats.filteredApplications).map((application, index) => (
                    <div key={application.id || index} className="d-flex justify-content-between align-items-center py-2 border-bottom">
                      <div className="flex-grow-1">
                        <div className="small fw-semibold text-truncate" style={{ maxWidth: '200px' }}>
                          {application.job?.title || 'Unknown Position'}
                        </div>
                        <div className="small text-muted">
                          {application.job?.companyName || application.job?.employer?.companyName || 'Unknown Company'}
                        </div>
                      </div>
                      <div className="text-end">
                        <Badge bg={getStatusVariant(application.status)} className="mb-1">
                          {getStatusDisplayText(application.status)}
                        </Badge>
                        <div className="small text-muted">
                          {formatDate(application.createdAt || application.appliedDate)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Application Trends */}
      <Card className="border-0 shadow-sm mb-4">
        <Card.Body>
          <h6 className="mb-3">Application Trends (Last 7 Days)</h6>
          <div className="d-flex align-items-end" style={{ height: '120px' }}>
            {stats.dailyApplications.map((day, index) => (
              <div key={index} className="flex-fill text-center mx-1">
                <div
                  className="bg-primary rounded-top mx-auto"
                  style={{
                    height: `${Math.max(1, (day.count / Math.max(1, ...stats.dailyApplications.map(d => d.count))) * 80)}px`,
                    width: '20px',
                    minHeight: day.count > 0 ? '5px' : '1px'
                  }}
                ></div>
                <div className="small text-muted mt-1">
                  {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
                </div>
                <div className="small fw-semibold">{day.count}</div>
              </div>
            ))}
          </div>
        </Card.Body>
      </Card>

      {/* Tips and Recommendations */}
      {stats.totalApplications > 0 && (
        <Card className="border-0 bg-light">
          <Card.Body>
            <h6 className="mb-3">💡 Tips to Improve Your Success</h6>
            <Row>
              <Col md={6}>
                <ul className="list-unstyled small mb-0">
                  {stats.successRate < 20 && (
                    <li className="mb-1">✅ Tailor your resume for each application</li>
                  )}
                  {stats.pendingApplications > stats.totalApplications * 0.7 && (
                    <li className="mb-1">✅ Follow up on pending applications</li>
                  )}
                  {stats.rejectedApplications > stats.totalApplications * 0.5 && (
                    <li className="mb-1">✅ Enhance your skills for targeted roles</li>
                  )}
                  <li className="mb-1">✅ Network with professionals in your industry</li>
                </ul>
              </Col>
              <Col md={6}>
                <ul className="list-unstyled small mb-0">
                  <li className="mb-1">✅ Practice common interview questions</li>
                  <li className="mb-1">✅ Update your portfolio regularly</li>
                  <li className="mb-1">✅ Request feedback on rejected applications</li>
                  <li className="mb-1">✅ Expand your job search criteria</li>
                </ul>
              </Col>
            </Row>
          </Card.Body>
        </Card>
      )}
    </div>
  );
};

export default ApplicationTracker;