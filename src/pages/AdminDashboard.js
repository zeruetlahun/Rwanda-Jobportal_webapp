// import React, { useState, useEffect } from 'react';
// import { Container, Row, Col, Card, Table, Button, Badge, Nav, Alert } from 'react-bootstrap';
// import { jobsAPI, applicationsAPI, employersAPI, usersAPI } from '../services/api';
// import { useAuth } from '../context/AuthContext';
// import ProtectedRoute from '../components/ProtectedRoute';

// const AdminDashboard = () => {
//   const { user } = useAuth();
//   const [activeTab, setActiveTab] = useState('jobs');
//   const [users, setUsers] = useState([]);
//   const [jobs, setJobs] = useState([]);
//   const [employers, setEmployers] = useState([]);
//   const [applications, setApplications] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [message, setMessage] = useState('');

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const fetchData = async () => {
//     try {
//       setLoading(true);
//       const [usersResponse, jobsResponse, employersResponse, applicationsResponse] = await Promise.all([
//         usersAPI.getAll(),
//         jobsAPI.getAll(),
//         employersAPI.getAll(),
//         applicationsAPI.getAll()
//       ]);

//       setUsers(usersResponse.data || []);
//       setJobs(jobsResponse.data || []);
//       setEmployers(employersResponse.data || []);
//       setApplications(applicationsResponse.data || []);
//     } catch (error) {
//       console.error('Error fetching admin data:', error);
//       setMessage('Error loading data. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const toggleJobStatus = async (jobId, currentStatus) => {
//     try {
//       setMessage('');
//       // Call the API to update job status
//       await jobsAPI.updateStatus(jobId, !currentStatus);
      
//       // Update local state
//       setJobs(prevJobs => 
//         prevJobs.map(job => 
//           job.id === jobId ? { ...job, isActive: !currentStatus } : job
//         )
//       );
      
//       setMessage(`Job ${!currentStatus ? 'activated' : 'deactivated'} successfully!`);
//     } catch (error) {
//       console.error('Error updating job status:', error);
//       setMessage('Error updating job status. Please try again.');
//     }
//   };

//   const toggleUserStatus = async (userId, currentStatus) => {
//     try {
//       setMessage('');
//       await usersAPI.updateStatus(userId, !currentStatus);
      
//       setUsers(prevUsers =>
//         prevUsers.map(user =>
//           user.id === userId ? { ...user, isActive: !currentStatus } : user
//         )
//       );
      
//       setMessage(`User ${!currentStatus ? 'activated' : 'deactivated'} successfully!`);
//     } catch (error) {
//       console.error('Error updating user status:', error);
//       setMessage('Error updating user status. Please try again.');
//     }
//   };

//   const toggleEmployerVerification = async (employerId, currentStatus) => {
//     try {
//       setMessage('');
//       await employersAPI.updateVerification(employerId, !currentStatus);
      
//       setEmployers(prevEmployers =>
//         prevEmployers.map(employer =>
//           employer.id === employerId ? { ...employer, verified: !currentStatus } : employer
//         )
//       );
      
//       setMessage(`Employer ${!currentStatus ? 'verified' : 'unverified'} successfully!`);
//     } catch (error) {
//       console.error('Error updating employer verification:', error);
//       setMessage('Error updating employer verification. Please try again.');
//     }
//   };

//   // Calculate statistics
//   const stats = {
//     totalUsers: users.length,
//     totalJobs: jobs.length,
//     totalEmployers: employers.length,
//     totalApplications: applications.length,
//     activeJobs: jobs.filter(job => job.isActive).length,
//     verifiedEmployers: employers.filter(emp => emp.verified).length,
//     pendingApplications: applications.filter(app => app.status === 'PENDING').length
//   };

//   if (loading) {
//     return (
//       <Container className="my-5">
//         <div className="text-center">Loading admin dashboard...</div>
//       </Container>
//     );
//   }

//   return (
//     <Container fluid className="my-4">
//       <Row>
//         <Col>
//           <h1>Admin Dashboard</h1>
//           <p className="text-muted">System administration and monitoring</p>
//         </Col>
//       </Row>

//       {message && (
//         <Alert variant="info" dismissible onClose={() => setMessage('')}>
//           {message}
//         </Alert>
//       )}

//       <Nav variant="tabs" className="mb-4">
//         <Nav.Item>
//           <Nav.Link 
//             active={activeTab === 'overview'} 
//             onClick={() => setActiveTab('overview')}
//           >
//             Overview
//           </Nav.Link>
//         </Nav.Item>
//         <Nav.Item>
//           <Nav.Link 
//             active={activeTab === 'users'} 
//             onClick={() => setActiveTab('users')}
//           >
//             Users ({stats.totalUsers})
//           </Nav.Link>
//         </Nav.Item>
//         <Nav.Item>
//           <Nav.Link 
//             active={activeTab === 'employers'} 
//             onClick={() => setActiveTab('employers')}
//           >
//             Employers ({stats.totalEmployers})
//           </Nav.Link>
//         </Nav.Item>
//         <Nav.Item>
//           <Nav.Link 
//             active={activeTab === 'jobs'} 
//             onClick={() => setActiveTab('jobs')}
//           >
//             Jobs ({stats.totalJobs})
//           </Nav.Link>
//         </Nav.Item>
//       </Nav>

//       {activeTab === 'overview' && (
//         <Row>
//           <Col lg={3} className="mb-4">
//             <Card className="dashboard-card text-center">
//               <Card.Body>
//                 <h3>{stats.totalUsers}</h3>
//                 <p className="text-muted">Total Users</p>
//               </Card.Body>
//             </Card>
//           </Col>
//           <Col lg={3} className="mb-4">
//             <Card className="dashboard-card text-center">
//               <Card.Body>
//                 <h3>{stats.totalEmployers}</h3>
//                 <p className="text-muted">Employers</p>
//               </Card.Body>
//             </Card>
//           </Col>
//           <Col lg={3} className="mb-4">
//             <Card className="dashboard-card text-center">
//               <Card.Body>
//                 <h3>{stats.totalJobs}</h3>
//                 <p className="text-muted">Total Jobs</p>
//               </Card.Body>
//             </Card>
//           </Col>
//           <Col lg={3} className="mb-4">
//             <Card className="dashboard-card text-center">
//               <Card.Body>
//                 <h3>{stats.totalApplications}</h3>
//                 <p className="text-muted">Applications</p>
//               </Card.Body>
//             </Card>
//           </Col>

//           <Col lg={6}>
//             <Card className="dashboard-card">
//               <Card.Body>
//                 <h5>Recent Jobs</h5>
//                 <Table responsive>
//                   <thead>
//                     <tr>
//                       <th>Title</th>
//                       <th>Company</th>
//                       <th>Status</th>
//                       <th>Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {jobs.slice(0, 5).map(job => (
//                       <tr key={job.id}>
//                         <td>{job.title}</td>
//                         <td>{job.companyName}</td>
//                         <td>
//                           <Badge bg={job.isActive ? 'success' : 'secondary'}>
//                             {job.isActive ? 'Active' : 'Inactive'}
//                           </Badge>
//                         </td>
//                         <td>
//                           <Button
//                             variant={job.isActive ? 'outline-warning' : 'outline-success'}
//                             size="sm"
//                             onClick={() => toggleJobStatus(job.id, job.isActive)}
//                           >
//                             {job.isActive ? 'Deactivate' : 'Activate'}
//                           </Button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </Table>
//               </Card.Body>
//             </Card>
//           </Col>

//           <Col lg={6}>
//             <Card className="dashboard-card">
//               <Card.Body>
//                 <h5>System Statistics</h5>
//                 <div className="mb-3">
//                   <strong>Active Jobs:</strong> {stats.activeJobs} / {stats.totalJobs}
//                 </div>
//                 <div className="mb-3">
//                   <strong>Verified Employers:</strong> {stats.verifiedEmployers} / {stats.totalEmployers}
//                 </div>
//                 <div className="mb-3">
//                   <strong>Pending Applications:</strong> {stats.pendingApplications}
//                 </div>
//                 <div className="mb-3">
//                   <strong>Job Seekers:</strong> {users.filter(u => u.role === 'JOB_SEEKER').length}
//                 </div>
//                 <div>
//                   <strong>Admins:</strong> {users.filter(u => u.role === 'ADMIN').length}
//                 </div>
//               </Card.Body>
//             </Card>
//           </Col>
//         </Row>
//       )}

//       {activeTab === 'users' && (
//         <Card className="dashboard-card">
//           <Card.Body>
//             <h5 className="mb-4">User Management</h5>
//             <Table responsive>
//               <thead>
//                 <tr>
//                   <th>ID</th>
//                   <th>Email</th>
//                   <th>Role</th>
//                   <th>Status</th>
//                   <th>Created</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {users.map(user => (
//                   <tr key={user.id}>
//                     <td>{user.id}</td>
//                     <td>{user.email}</td>
//                     <td>
//                       <Badge bg="secondary">{user.role}</Badge>
//                     </td>
//                     <td>
//                       <Badge bg={user.isActive ? 'success' : 'danger'}>
//                         {user.isActive ? 'Active' : 'Inactive'}
//                       </Badge>
//                     </td>
//                     <td>{new Date(user.createdAt).toLocaleDateString()}</td>
//                     <td>
//                       <Button
//                         variant={user.isActive ? 'outline-warning' : 'outline-success'}
//                         size="sm"
//                         onClick={() => toggleUserStatus(user.id, user.isActive)}
//                       >
//                         {user.isActive ? 'Deactivate' : 'Activate'}
//                       </Button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </Table>
//           </Card.Body>
//         </Card>
//       )}

//       {activeTab === 'employers' && (
//         <Card className="dashboard-card">
//           <Card.Body>
//             <h5 className="mb-4">Employer Management</h5>
//             <Table responsive>
//               <thead>
//                 <tr>
//                   <th>Company</th>
//                   <th>Industry</th>
//                   <th>Verification</th>
//                   <th>Jobs Posted</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {employers.map(employer => (
//                   <tr key={employer.id}>
//                     <td>
//                       <div>
//                         <strong>{employer.companyName}</strong>
//                         {employer.website && (
//                           <div>
//                             <small>
//                               <a href={employer.website} target="_blank" rel="noopener noreferrer">
//                                 {employer.website}
//                               </a>
//                             </small>
//                           </div>
//                         )}
//                       </div>
//                     </td>
//                     <td>{employer.industry}</td>
//                     <td>
//                       <Badge bg={employer.verified ? 'success' : 'warning'}>
//                         {employer.verified ? 'Verified' : 'Unverified'}
//                       </Badge>
//                     </td>
//                     <td>
//                       {jobs.filter(job => job.employer?.id === employer.id).length}
//                     </td>
//                     <td>
//                       <Button
//                         variant={employer.verified ? 'outline-warning' : 'outline-success'}
//                         size="sm"
//                         onClick={() => toggleEmployerVerification(employer.id, employer.verified)}
//                       >
//                         {employer.verified ? 'Unverify' : 'Verify'}
//                       </Button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </Table>
//           </Card.Body>
//         </Card>
//       )}

//       {activeTab === 'jobs' && (
//         <Card className="dashboard-card">
//           <Card.Body>
//             <h5 className="mb-4">Job Management</h5>
//             <Table responsive>
//               <thead>
//                 <tr>
//                   <th>Title</th>
//                   <th>Company</th>
//                   <th>Type</th>
//                   <th>Status</th>
//                   <th>Applications</th>
//                   <th>Created</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {jobs.map(job => (
//                   <tr key={job.id}>
//                     <td>{job.title}</td>
//                     <td>{job.companyName}</td>
//                     <td>
//                       <Badge bg="info">{job.jobType}</Badge>
//                     </td>
//                     <td>
//                       <Badge bg={job.isActive ? 'success' : 'secondary'}>
//                         {job.isActive ? 'Active' : 'Inactive'}
//                       </Badge>
//                     </td>
//                     <td>
//                       {applications.filter(app => app.job?.id === job.id).length}
//                     </td>
//                     <td>{new Date(job.createdAt).toLocaleDateString()}</td>
//                     <td>
//                       <Button
//                         variant={job.isActive ? 'outline-warning' : 'outline-success'}
//                         size="sm"
//                         onClick={() => toggleJobStatus(job.id, job.isActive)}
//                       >
//                         {job.isActive ? 'Deactivate' : 'Activate'}
//                       </Button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </Table>
//           </Card.Body>
//         </Card>
//       )}
//     </Container>
//   );
// };

// const ProtectedAdminDashboard = () => (
//   <ProtectedRoute requiredRole="ADMIN">
//     <AdminDashboard />
//   </ProtectedRoute>
// );

// export default ProtectedAdminDashboard;

// import React, { useState, useEffect } from 'react';
// import { Container, Row, Col, Card, Table, Button, Badge, Nav, Alert } from 'react-bootstrap';
// import { jobsAPI, applicationsAPI, employersAPI, usersAPI } from '../services/api';
// import { useAuth } from '../context/AuthContext';
// import ProtectedRoute from '../components/ProtectedRoute';

// const AdminDashboard = () => {
//   const { user } = useAuth();
//   const [activeTab, setActiveTab] = useState('overview');
//   const [users, setUsers] = useState([]);
//   const [jobs, setJobs] = useState([]);
//   const [employers, setEmployers] = useState([]);
//   const [applications, setApplications] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [message, setMessage] = useState('');

//   useEffect(() => {
//     fetchData();
//   }, []);

//   const fetchData = async () => {
//     try {
//       setLoading(true);
//       const [usersResponse, jobsResponse, employersResponse, applicationsResponse] = await Promise.all([
//         usersAPI.getAll(),
//         jobsAPI.getAll(),
//         employersAPI.getAll(),
//         applicationsAPI.getAll()
//       ]);

//       // Safely set data with fallbacks
//       setUsers(Array.isArray(usersResponse?.data) ? usersResponse.data : []);
//       setJobs(Array.isArray(jobsResponse?.data) ? jobsResponse.data : []);
//       setEmployers(Array.isArray(employersResponse?.data) ? employersResponse.data : []);
//       setApplications(Array.isArray(applicationsResponse?.data) ? applicationsResponse.data : []);
//     } catch (error) {
//       console.error('Error fetching admin data:', error);
//       setMessage('Error loading data. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const toggleJobStatus = async (jobId, currentStatus) => {
//     try {
//       setMessage('');
//       await jobsAPI.updateStatus(jobId, !currentStatus);
      
//       setJobs(prevJobs => 
//         prevJobs.map(job => 
//           job.id === jobId ? { ...job, isActive: !currentStatus } : job
//         )
//       );
      
//       setMessage(`Job ${!currentStatus ? 'activated' : 'deactivated'} successfully!`);
//     } catch (error) {
//       console.error('Error updating job status:', error);
//       setMessage('Error updating job status. Please try again.');
//     }
//   };

//   const toggleUserStatus = async (userId, currentStatus) => {
//     try {
//       setMessage('');
//       await usersAPI.updateStatus(userId, !currentStatus);
      
//       setUsers(prevUsers =>
//         prevUsers.map(user =>
//           user.id === userId ? { ...user, isActive: !currentStatus } : user
//         )
//       );
      
//       setMessage(`User ${!currentStatus ? 'activated' : 'deactivated'} successfully!`);
//     } catch (error) {
//       console.error('Error updating user status:', error);
//       setMessage('Error updating user status. Please try again.');
//     }
//   };

//   const toggleEmployerVerification = async (employerId, currentStatus) => {
//     try {
//       setMessage('');
//       await employersAPI.updateVerification(employerId, !currentStatus);
      
//       setEmployers(prevEmployers =>
//         prevEmployers.map(employer =>
//           employer.id === employerId ? { ...employer, verified: !currentStatus } : employer
//         )
//       );
      
//       setMessage(`Employer ${!currentStatus ? 'verified' : 'unverified'} successfully!`);
//     } catch (error) {
//       console.error('Error updating employer verification:', error);
//       setMessage('Error updating employer verification. Please try again.');
//     }
//   };

//   // Safe calculation of statistics
//   const stats = {
//     totalUsers: Array.isArray(users) ? users.length : 0,
//     totalJobs: Array.isArray(jobs) ? jobs.length : 0,
//     totalEmployers: Array.isArray(employers) ? employers.length : 0,
//     totalApplications: Array.isArray(applications) ? applications.length : 0,
//     activeJobs: Array.isArray(jobs) ? jobs.filter(job => job.isActive).length : 0,
//     verifiedEmployers: Array.isArray(employers) ? employers.filter(emp => emp.verified).length : 0,
//     pendingApplications: Array.isArray(applications) ? applications.filter(app => app.status === 'PENDING').length : 0
//   };

//   // Safe array methods for rendering
//   const safeApplications = Array.isArray(applications) ? applications : [];
//   const safeUsers = Array.isArray(users) ? users : [];
//   const safeJobs = Array.isArray(jobs) ? jobs : [];
//   const safeEmployers = Array.isArray(employers) ? employers : [];

//   if (loading) {
//     return (
//       <Container className="my-5">
//         <div className="text-center">Loading admin dashboard...</div>
//       </Container>
//     );
//   }

//   return (
//     <Container fluid className="my-4">
//       <Row>
//         <Col>
//           <h1>Admin Dashboard</h1>
//           <p className="text-muted">System administration and monitoring</p>
//         </Col>
//       </Row>

//       {message && (
//         <Alert variant="info" dismissible onClose={() => setMessage('')}>
//           {message}
//         </Alert>
//       )}

//       <Nav variant="tabs" className="mb-4">
//         <Nav.Item>
//           <Nav.Link 
//             active={activeTab === 'overview'} 
//             onClick={() => setActiveTab('overview')}
//           >
//             Overview
//           </Nav.Link>
//         </Nav.Item>
//         <Nav.Item>
//           <Nav.Link 
//             active={activeTab === 'users'} 
//             onClick={() => setActiveTab('users')}
//           >
//             Users ({stats.totalUsers})
//           </Nav.Link>
//         </Nav.Item>
//         <Nav.Item>
//           <Nav.Link 
//             active={activeTab === 'employers'} 
//             onClick={() => setActiveTab('employers')}
//           >
//             Employers ({stats.totalEmployers})
//           </Nav.Link>
//         </Nav.Item>
//         <Nav.Item>
//           <Nav.Link 
//             active={activeTab === 'jobs'} 
//             onClick={() => setActiveTab('jobs')}
//           >
//             Jobs ({stats.totalJobs})
//           </Nav.Link>
//         </Nav.Item>
//       </Nav>

//       {activeTab === 'overview' && (
//         <Row>
//           <Col lg={3} className="mb-4">
//             <Card className="dashboard-card text-center">
//               <Card.Body>
//                 <h3>{stats.totalUsers}</h3>
//                 <p className="text-muted">Total Users</p>
//               </Card.Body>
//             </Card>
//           </Col>
//           <Col lg={3} className="mb-4">
//             <Card className="dashboard-card text-center">
//               <Card.Body>
//                 <h3>{stats.totalEmployers}</h3>
//                 <p className="text-muted">Employers</p>
//               </Card.Body>
//             </Card>
//           </Col>
//           <Col lg={3} className="mb-4">
//             <Card className="dashboard-card text-center">
//               <Card.Body>
//                 <h3>{stats.totalJobs}</h3>
//                 <p className="text-muted">Total Jobs</p>
//               </Card.Body>
//             </Card>
//           </Col>
//           <Col lg={3} className="mb-4">
//             <Card className="dashboard-card text-center">
//               <Card.Body>
//                 <h3>{stats.totalApplications}</h3>
//                 <p className="text-muted">Applications</p>
//               </Card.Body>
//             </Card>
//           </Col>

//           <Col lg={6}>
//             <Card className="dashboard-card">
//               <Card.Body>
//                 <h5>Recent Jobs</h5>
//                 <Table responsive>
//                   <thead>
//                     <tr>
//                       <th>Title</th>
//                       <th>Company</th>
//                       <th>Status</th>
//                       <th>Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {safeJobs.slice(0, 5).map(job => (
//                       <tr key={job.id}>
//                         <td>{job.title}</td>
//                         <td>{job.companyName}</td>
//                         <td>
//                           <Badge bg={job.isActive ? 'success' : 'secondary'}>
//                             {job.isActive ? 'Active' : 'Inactive'}
//                           </Badge>
//                         </td>
//                         <td>
//                           <Button
//                             variant={job.isActive ? 'outline-warning' : 'outline-success'}
//                             size="sm"
//                             onClick={() => toggleJobStatus(job.id, job.isActive)}
//                           >
//                             {job.isActive ? 'Deactivate' : 'Activate'}
//                           </Button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </Table>
//               </Card.Body>
//             </Card>
//           </Col>

//           <Col lg={6}>
//             <Card className="dashboard-card">
//               <Card.Body>
//                 <h5>System Statistics</h5>
//                 <div className="mb-3">
//                   <strong>Active Jobs:</strong> {stats.activeJobs} / {stats.totalJobs}
//                 </div>
//                 <div className="mb-3">
//                   <strong>Verified Employers:</strong> {stats.verifiedEmployers} / {stats.totalEmployers}
//                 </div>
//                 <div className="mb-3">
//                   <strong>Pending Applications:</strong> {stats.pendingApplications}
//                 </div>
//                 <div className="mb-3">
//                   <strong>Job Seekers:</strong> {safeUsers.filter(u => u.role === 'JOB_SEEKER').length}
//                 </div>
//                 <div>
//                   <strong>Admins:</strong> {safeUsers.filter(u => u.role === 'ADMIN').length}
//                 </div>
//               </Card.Body>
//             </Card>
//           </Col>
//         </Row>
//       )}

//       {activeTab === 'users' && (
//         <Card className="dashboard-card">
//           <Card.Body>
//             <h5 className="mb-4">User Management</h5>
//             <Table responsive>
//               <thead>
//                 <tr>
//                   <th>ID</th>
//                   <th>Email</th>
//                   <th>Role</th>
//                   <th>Status</th>
//                   <th>Created</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {safeUsers.map(user => (
//                   <tr key={user.id}>
//                     <td>{user.id}</td>
//                     <td>{user.email}</td>
//                     <td>
//                       <Badge bg="secondary">{user.role}</Badge>
//                     </td>
//                     <td>
//                       <Badge bg={user.isActive ? 'success' : 'danger'}>
//                         {user.isActive ? 'Active' : 'Inactive'}
//                       </Badge>
//                     </td>
//                     <td>{new Date(user.createdAt).toLocaleDateString()}</td>
//                     <td>
//                       <Button
//                         variant={user.isActive ? 'outline-warning' : 'outline-success'}
//                         size="sm"
//                         onClick={() => toggleUserStatus(user.id, user.isActive)}
//                       >
//                         {user.isActive ? 'Deactivate' : 'Activate'}
//                       </Button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </Table>
//           </Card.Body>
//         </Card>
//       )}

//       {activeTab === 'employers' && (
//         <Card className="dashboard-card">
//           <Card.Body>
//             <h5 className="mb-4">Employer Management</h5>
//             <Table responsive>
//               <thead>
//                 <tr>
//                   <th>Company</th>
//                   <th>Industry</th>
//                   <th>Verification</th>
//                   <th>Jobs Posted</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {safeEmployers.map(employer => (
//                   <tr key={employer.id}>
//                     <td>
//                       <div>
//                         <strong>{employer.companyName}</strong>
//                         {employer.website && (
//                           <div>
//                             <small>
//                               <a href={employer.website} target="_blank" rel="noopener noreferrer">
//                                 {employer.website}
//                               </a>
//                             </small>
//                           </div>
//                         )}
//                       </div>
//                     </td>
//                     <td>{employer.industry}</td>
//                     <td>
//                       <Badge bg={employer.verified ? 'success' : 'warning'}>
//                         {employer.verified ? 'Verified' : 'Unverified'}
//                       </Badge>
//                     </td>
//                     <td>
//                       {safeJobs.filter(job => job.employer?.id === employer.id).length}
//                     </td>
//                     <td>
//                       <Button
//                         variant={employer.verified ? 'outline-warning' : 'outline-success'}
//                         size="sm"
//                         onClick={() => toggleEmployerVerification(employer.id, employer.verified)}
//                       >
//                         {employer.verified ? 'Unverify' : 'Verify'}
//                       </Button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </Table>
//           </Card.Body>
//         </Card>
//       )}

//       {activeTab === 'jobs' && (
//         <Card className="dashboard-card">
//           <Card.Body>
//             <h5 className="mb-4">Job Management</h5>
//             <Table responsive>
//               <thead>
//                 <tr>
//                   <th>Title</th>
//                   <th>Company</th>
//                   <th>Type</th>
//                   <th>Status</th>
//                   <th>Applications</th>
//                   <th>Created</th>
//                   <th>Actions</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {safeJobs.map(job => (
//                   <tr key={job.id}>
//                     <td>{job.title}</td>
//                     <td>{job.companyName}</td>
//                     <td>
//                       <Badge bg="info">{job.jobType}</Badge>
//                     </td>
//                     <td>
//                       <Badge bg={job.isActive ? 'success' : 'secondary'}>
//                         {job.isActive ? 'Active' : 'Inactive'}
//                       </Badge>
//                     </td>
//                     <td>
//                       {safeApplications.filter(app => app.job?.id === job.id).length}
//                     </td>
//                     <td>{new Date(job.createdAt).toLocaleDateString()}</td>
//                     <td>
//                       <Button
//                         variant={job.isActive ? 'outline-warning' : 'outline-success'}
//                         size="sm"
//                         onClick={() => toggleJobStatus(job.id, job.isActive)}
//                       >
//                         {job.isActive ? 'Deactivate' : 'Activate'}
//                       </Button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </Table>
//           </Card.Body>
//         </Card>
//       )}
//     </Container>
//   );
// };

// const ProtectedAdminDashboard = () => (
//   <ProtectedRoute requiredRole="ADMIN">
//     <AdminDashboard />
//   </ProtectedRoute>
// );

// export default ProtectedAdminDashboard;


import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Table, Button, Badge, Nav, Alert, Modal } from 'react-bootstrap';
import { jobsAPI, applicationsAPI, employersAPI, usersAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ProtectedRoute from '../components/ProtectedRoute';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [employers, setEmployers] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [deleteType, setDeleteType] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [usersResponse, jobsResponse, employersResponse, applicationsResponse] = await Promise.all([
        usersAPI.getAll(),
        jobsAPI.getAll(),
        employersAPI.getAll(),
        applicationsAPI.getAll()
      ]);

      setUsers(Array.isArray(usersResponse?.data) ? usersResponse.data : []);
      setJobs(Array.isArray(jobsResponse?.data) ? jobsResponse.data : []);
      setEmployers(Array.isArray(employersResponse?.data) ? employersResponse.data : []);
      setApplications(Array.isArray(applicationsResponse?.data) ? applicationsResponse.data : []);
    } catch (error) {
      console.error('Error fetching admin data:', error);
      setMessage('Error loading data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Delete Functions
  const handleDeleteClick = (item, type) => {
    setItemToDelete(item);
    setDeleteType(type);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      setMessage('');
      
      switch (deleteType) {
        case 'user':
          await usersAPI.delete(itemToDelete.id);
          setUsers(prevUsers => prevUsers.filter(user => user.id !== itemToDelete.id));
          setMessage('User deleted successfully!');
          break;
          
        case 'employer':
          await employersAPI.delete(itemToDelete.id);
          setEmployers(prevEmployers => prevEmployers.filter(employer => employer.id !== itemToDelete.id));
          // Also remove jobs from this employer
          setJobs(prevJobs => prevJobs.filter(job => job.employer?.id !== itemToDelete.id));
          setMessage('Employer deleted successfully!');
          break;
          
        case 'job':
          await jobsAPI.delete(itemToDelete.id);
          setJobs(prevJobs => prevJobs.filter(job => job.id !== itemToDelete.id));
          // Also remove applications for this job
          setApplications(prevApps => prevApps.filter(app => app.job?.id !== itemToDelete.id));
          setMessage('Job deleted successfully!');
          break;
          
        default:
          break;
      }
      
      setShowDeleteModal(false);
      setItemToDelete(null);
      setDeleteType('');
    } catch (error) {
      console.error(`Error deleting ${deleteType}:`, error);
      setMessage(`Error deleting ${deleteType}. Please try again.`);
      setShowDeleteModal(false);
    }
  };

  const handleDeleteCancel = () => {
    setShowDeleteModal(false);
    setItemToDelete(null);
    setDeleteType('');
  };

  const toggleJobStatus = async (jobId, currentStatus) => {
    try {
      setMessage('');
      await jobsAPI.updateStatus(jobId, !currentStatus);
      
      setJobs(prevJobs => 
        prevJobs.map(job => 
          job.id === jobId ? { ...job, isActive: !currentStatus } : job
        )
      );
      
      setMessage(`Job ${!currentStatus ? 'activated' : 'deactivated'} successfully!`);
    } catch (error) {
      console.error('Error updating job status:', error);
      setMessage('Error updating job status. Please try again.');
    }
  };

  const toggleUserStatus = async (userId, currentStatus) => {
    try {
      setMessage('');
      await usersAPI.updateStatus(userId, !currentStatus);
      
      setUsers(prevUsers =>
        prevUsers.map(user =>
          user.id === userId ? { ...user, isActive: !currentStatus } : user
        )
      );
      
      setMessage(`User ${!currentStatus ? 'activated' : 'deactivated'} successfully!`);
    } catch (error) {
      console.error('Error updating user status:', error);
      setMessage('Error updating user status. Please try again.');
    }
  };

  const toggleEmployerVerification = async (employerId, currentStatus) => {
    try {
      setMessage('');
      await employersAPI.updateVerification(employerId, !currentStatus);
      
      setEmployers(prevEmployers =>
        prevEmployers.map(employer =>
          employer.id === employerId ? { ...employer, verified: !currentStatus } : employer
        )
      );
      
      setMessage(`Employer ${!currentStatus ? 'verified' : 'unverified'} successfully!`);
    } catch (error) {
      console.error('Error updating employer verification:', error);
      setMessage('Error updating employer verification. Please try again.');
    }
  };

  // Calculate statistics
  const stats = {
    totalUsers: Array.isArray(users) ? users.length : 0,
    totalJobs: Array.isArray(jobs) ? jobs.length : 0,
    totalEmployers: Array.isArray(employers) ? employers.length : 0,
    totalApplications: Array.isArray(applications) ? applications.length : 0,
    activeJobs: Array.isArray(jobs) ? jobs.filter(job => job.isActive).length : 0,
    verifiedEmployers: Array.isArray(employers) ? employers.filter(emp => emp.verified).length : 0,
    pendingApplications: Array.isArray(applications) ? applications.filter(app => app.status === 'PENDING').length : 0
  };

  // Safe array methods for rendering
  const safeApplications = Array.isArray(applications) ? applications : [];
  const safeUsers = Array.isArray(users) ? users : [];
  const safeJobs = Array.isArray(jobs) ? jobs : [];
  const safeEmployers = Array.isArray(employers) ? employers : [];

  // Get item name for delete confirmation
  const getItemName = () => {
    if (!itemToDelete) return '';
    
    switch (deleteType) {
      case 'user':
        return itemToDelete.email;
      case 'employer':
        return itemToDelete.companyName;
      case 'job':
        return itemToDelete.title;
      default:
        return '';
    }
  };

  if (loading) {
    return (
      <Container className="my-5">
        <div className="text-center">Loading admin dashboard...</div>
      </Container>
    );
  }

  return (
    <Container fluid className="my-4">
      <Row>
        <Col>
          <h1>Admin Dashboard</h1>
          <p className="text-muted">System administration and monitoring</p>
        </Col>
      </Row>

      {message && (
        <Alert variant="info" dismissible onClose={() => setMessage('')}>
          {message}
        </Alert>
      )}

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={handleDeleteCancel}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Are you sure you want to delete this {deleteType}?</p>
          <p><strong>{getItemName()}</strong></p>
          <Alert variant="warning" className="mb-0">
            <small>This action cannot be undone.</small>
          </Alert>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleDeleteCancel}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDeleteConfirm}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>

      <Nav variant="tabs" className="mb-4">
        <Nav.Item>
          <Nav.Link 
            active={activeTab === 'overview'} 
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link 
            active={activeTab === 'users'} 
            onClick={() => setActiveTab('users')}
          >
            Users ({stats.totalUsers})
          </Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link 
            active={activeTab === 'employers'} 
            onClick={() => setActiveTab('employers')}
          >
            Employers ({stats.totalEmployers})
          </Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link 
            active={activeTab === 'jobs'} 
            onClick={() => setActiveTab('jobs')}
          >
            Jobs ({stats.totalJobs})
          </Nav.Link>
        </Nav.Item>
      </Nav>

      {activeTab === 'overview' && (
        <Row>
          <Col lg={3} className="mb-4">
            <Card className="dashboard-card text-center">
              <Card.Body>
                <h3>{stats.totalUsers}</h3>
                <p className="text-muted">Total Users</p>
              </Card.Body>
            </Card>
          </Col>
          <Col lg={3} className="mb-4">
            <Card className="dashboard-card text-center">
              <Card.Body>
                <h3>{stats.totalEmployers}</h3>
                <p className="text-muted">Employers</p>
              </Card.Body>
            </Card>
          </Col>
          <Col lg={3} className="mb-4">
            <Card className="dashboard-card text-center">
              <Card.Body>
                <h3>{stats.totalJobs}</h3>
                <p className="text-muted">Total Jobs</p>
              </Card.Body>
            </Card>
          </Col>
          <Col lg={3} className="mb-4">
            <Card className="dashboard-card text-center">
              <Card.Body>
                <h3>{stats.totalApplications}</h3>
                <p className="text-muted">Applications</p>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={6}>
            <Card className="dashboard-card">
              <Card.Body>
                <h5>Recent Jobs</h5>
                <Table responsive>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Company</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {safeJobs.slice(0, 5).map(job => (
                      <tr key={job.id}>
                        <td>{job.title}</td>
                        <td>{job.companyName}</td>
                        <td>
                          <Badge bg={job.isActive ? 'success' : 'secondary'}>
                            {job.isActive ? 'Active' : 'Inactive'}
                          </Badge>
                        </td>
                        <td>
                          <div className="d-flex gap-1">
                            <Button
                              variant={job.isActive ? 'outline-warning' : 'outline-success'}
                              size="sm"
                              onClick={() => toggleJobStatus(job.id, job.isActive)}
                            >
                              {job.isActive ? 'Deactivate' : 'Activate'}
                            </Button>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => handleDeleteClick(job, 'job')}
                            >
                              Delete
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={6}>
            <Card className="dashboard-card">
              <Card.Body>
                <h5>System Statistics</h5>
                <div className="mb-3">
                  <strong>Active Jobs:</strong> {stats.activeJobs} / {stats.totalJobs}
                </div>
                <div className="mb-3">
                  <strong>Verified Employers:</strong> {stats.verifiedEmployers} / {stats.totalEmployers}
                </div>
                <div className="mb-3">
                  <strong>Pending Applications:</strong> {stats.pendingApplications}
                </div>
                <div className="mb-3">
                  <strong>Job Seekers:</strong> {safeUsers.filter(u => u.role === 'JOB_SEEKER').length}
                </div>
                <div>
                  <strong>Admins:</strong> {safeUsers.filter(u => u.role === 'ADMIN').length}
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}

      {activeTab === 'users' && (
        <Card className="dashboard-card">
          <Card.Body>
            <h5 className="mb-4">User Management</h5>
            <Table responsive>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {safeUsers.map(user => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.email}</td>
                    <td>
                      <Badge bg="secondary">{user.role}</Badge>
                    </td>
                    <td>
                      <Badge bg={user.isActive ? 'success' : 'danger'}>
                        {user.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td>
                      <div className="d-flex gap-1">
                        <Button
                          variant={user.isActive ? 'outline-warning' : 'outline-success'}
                          size="sm"
                          onClick={() => toggleUserStatus(user.id, user.isActive)}
                        >
                          {user.isActive ? 'Deactivate' : 'Activate'}
                        </Button>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleDeleteClick(user, 'user')}
                        >
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      )}

      {activeTab === 'employers' && (
        <Card className="dashboard-card">
          <Card.Body>
            <h5 className="mb-4">Employer Management</h5>
            <Table responsive>
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Industry</th>
                  <th>Verification</th>
                  <th>Jobs Posted</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {safeEmployers.map(employer => (
                  <tr key={employer.id}>
                    <td>
                      <div>
                        <strong>{employer.companyName}</strong>
                        {employer.website && (
                          <div>
                            <small>
                              <a href={employer.website} target="_blank" rel="noopener noreferrer">
                                {employer.website}
                              </a>
                            </small>
                          </div>
                        )}
                      </div>
                    </td>
                    <td>{employer.industry}</td>
                    <td>
                      <Badge bg={employer.verified ? 'success' : 'warning'}>
                        {employer.verified ? 'Verified' : 'Unverified'}
                      </Badge>
                    </td>
                    <td>
                      {safeJobs.filter(job => job.employer?.id === employer.id).length}
                    </td>
                    <td>
                      <div className="d-flex gap-1">
                        <Button
                          variant={employer.verified ? 'outline-warning' : 'outline-success'}
                          size="sm"
                          onClick={() => toggleEmployerVerification(employer.id, employer.verified)}
                        >
                          {employer.verified ? 'Unverify' : 'Verify'}
                        </Button>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleDeleteClick(employer, 'employer')}
                        >
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      )}

      {activeTab === 'jobs' && (
        <Card className="dashboard-card">
          <Card.Body>
            <h5 className="mb-4">Job Management</h5>
            <Table responsive>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Company</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Applications</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {safeJobs.map(job => (
                  <tr key={job.id}>
                    <td>{job.title}</td>
                    <td>{job.companyName}</td>
                    <td>
                      <Badge bg="info">{job.jobType}</Badge>
                    </td>
                    <td>
                      <Badge bg={job.isActive ? 'success' : 'secondary'}>
                        {job.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </td>
                    <td>
                      {safeApplications.filter(app => app.job?.id === job.id).length}
                    </td>
                    <td>{new Date(job.createdAt).toLocaleDateString()}</td>
                    <td>
                      <div className="d-flex gap-1">
                        <Button
                          variant={job.isActive ? 'outline-warning' : 'outline-success'}
                          size="sm"
                          onClick={() => toggleJobStatus(job.id, job.isActive)}
                        >
                          {job.isActive ? 'Deactivate' : 'Activate'}
                        </Button>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleDeleteClick(job, 'job')}
                        >
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      )}
    </Container>
  );
};

const ProtectedAdminDashboard = () => (
  <ProtectedRoute requiredRole="ADMIN">
    <AdminDashboard />
  </ProtectedRoute>
);

export default ProtectedAdminDashboard;