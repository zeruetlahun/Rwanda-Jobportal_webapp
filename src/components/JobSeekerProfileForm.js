import React, { useState, useEffect } from 'react';
import { Form, Button, Alert, Card, Row, Col } from 'react-bootstrap';
import { jobSeekersAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const JobSeekerProfileForm = ({ onSuccess, initialData }) => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    summary: '',
    skills: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        fullName: initialData.fullName || '',
        phone: initialData.phone || '',
        address: initialData.address || '',
        summary: initialData.summary || '',
        skills: initialData.skills || '',
        resume: initialData.resume || ''
      });
      setIsEdit(true);
    }
  }, [initialData]);

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError('');

  try {
    const profileData = {
      ...formData,
      user: { id: user.id }
    };

    let response;
    if (isEdit) {
      response = await jobSeekersAPI.update(initialData.id, profileData);
    } else {
      response = await jobSeekersAPI.create(profileData);
    }

    if (response.data) {
      // Trigger profile created event for dashboard to refresh
      window.dispatchEvent(new CustomEvent('profileCreated'));
      onSuccess?.(response.data);
    }
  } catch (error) {
    console.error('Error saving profile:', error);
    setError('Failed to save profile. Please try again.');
  } finally {
    setLoading(false);
  }
};

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <Card className="dashboard-card">
      <Card.Body>
        <h4>{isEdit ? 'Edit Your Profile' : 'Complete Your Profile'}</h4>
        <p className="text-muted mb-4">
          {isEdit 
            ? 'Update your profile information to help employers find you.'
            : 'Complete your profile to start applying for jobs.'
          }
        </p>

        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Full Name *</Form.Label>
                <Form.Control
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Phone Number</Form.Label>
                <Form.Control
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                />
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label>Address</Form.Label>
            <Form.Control
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter your location"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Professional Summary</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              name="summary"
              value={formData.summary}
              onChange={handleChange}
              placeholder="Describe your professional background, experience, and career goals..."
            />
            <Form.Text className="text-muted">
              This helps employers understand your qualifications and interests.
            </Form.Text>
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label>Skills</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="List your skills separated by commas (e.g., JavaScript, React, Project Management, Communication)"
            />
            <Form.Text className="text-muted">
              Separate each skill with a comma for better searchability.
            </Form.Text>
          </Form.Group>

          <div className="d-flex gap-2">
            <Button 
              variant="primary" 
              type="submit" 
              disabled={loading}
            >
              {loading ? 'Saving...' : (isEdit ? 'Update Profile' : 'Complete Profile')}
            </Button>
            {onSuccess && (
              <Button 
                variant="outline-secondary" 
                onClick={() => onSuccess(null)}
              >
                Cancel
              </Button>
            )}
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
};

export default JobSeekerProfileForm;




// import React, { useState, useEffect } from 'react';
// import { Form, Button, Alert, Card, Row, Col, ProgressBar, Badge } from 'react-bootstrap';
// import { jobSeekersAPI } from '../services/api';
// import { useAuth } from '../context/AuthContext';

// const JobSeekerProfileForm = ({ onSuccess, initialData }) => {
//   const { user } = useAuth();
//   const [formData, setFormData] = useState({
//     fullName: '',
//     phone: '',
//     address: '',
//     summary: '',
//     skills: '',
//     resume: null
//   });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [isEdit, setIsEdit] = useState(false);
//   const [uploadProgress, setUploadProgress] = useState(0);
//   const [resumeFile, setResumeFile] = useState(null);
//   const [existingResume, setExistingResume] = useState(null);

//   useEffect(() => {
//     if (initialData) {
//       setFormData({
//         fullName: initialData.fullName || '',
//         phone: initialData.phone || '',
//         address: initialData.address || '',
//         summary: initialData.summary || '',
//         skills: initialData.skills || ''
//       });
//       setExistingResume(initialData.resume || null);
//       setIsEdit(true);
//     }
//   }, [initialData]);

//   const handleFileChange = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       // Validate file type
//       const allowedTypes = [
//         'application/pdf',
//         'application/msword',
//         'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
//         'text/plain'
//       ];
      
//       if (!allowedTypes.includes(file.type)) {
//         setError('Please upload a valid resume file (PDF, DOC, DOCX, or TXT)');
//         return;
//       }

//       // Validate file size (5MB max)
//       if (file.size > 5 * 1024 * 1024) {
//         setError('File size must be less than 5MB');
//         return;
//       }

//       setResumeFile(file);
//       setError('');
      
//       // Simulate file reading for preview
//       const reader = new FileReader();
//       reader.onload = (e) => {
//         setFormData(prev => ({
//           ...prev,
//           resume: e.target.result
//         }));
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');

//     try {
//       // Create FormData for file upload
//       const submitData = new FormData();
      
//       // Append form fields
//       submitData.append('fullName', formData.fullName);
//       submitData.append('phone', formData.phone);
//       submitData.append('address', formData.address);
//       submitData.append('summary', formData.summary);
//       submitData.append('skills', formData.skills);
//       submitData.append('userId', user.id);

//       // Append resume file if selected
//       if (resumeFile) {
//         submitData.append('resume', resumeFile);
//       }

//       let response;
//       if (isEdit) {
//         response = await jobSeekersAPI.update(initialData.id, submitData, {
//           headers: {
//             'Content-Type': 'multipart/form-data',
//           },
//           onUploadProgress: (progressEvent) => {
//             const progress = Math.round(
//               (progressEvent.loaded * 100) / progressEvent.total
//             );
//             setUploadProgress(progress);
//           }
//         });
//       } else {
//         response = await jobSeekersAPI.create(submitData, {
//           headers: {
//             'Content-Type': 'multipart/form-data',
//           },
//           onUploadProgress: (progressEvent) => {
//             const progress = Math.round(
//               (progressEvent.loaded * 100) / progressEvent.total
//             );
//             setUploadProgress(progress);
//           }
//         });
//       }

//       if (response.data) {
//         // Trigger profile created event for dashboard to refresh
//         window.dispatchEvent(new CustomEvent('profileCreated'));
//         onSuccess?.(response.data);
//       }
//     } catch (error) {
//       console.error('Error saving profile:', error);
//       setError(error.response?.data?.message || 'Failed to save profile. Please try again.');
//     } finally {
//       setLoading(false);
//       setUploadProgress(0);
//     }
//   };

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value
//     });
//   };

//   const removeResume = () => {
//     setResumeFile(null);
//     setFormData(prev => ({
//       ...prev,
//       resume: null
//     }));
//     setExistingResume(null);
//   };

//   const getFileIcon = (fileName) => {
//     if (fileName?.includes('.pdf')) return '📄';
//     if (fileName?.includes('.doc')) return '📝';
//     if (fileName?.includes('.txt')) return '📃';
//     return '📎';
//   };

//   const formatFileSize = (bytes) => {
//     if (!bytes) return '';
//     const sizes = ['Bytes', 'KB', 'MB', 'GB'];
//     const i = Math.floor(Math.log(bytes) / Math.log(1024));
//     return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
//   };

//   return (
//     <Card className="dashboard-card">
//       <Card.Body>
//         <h4>{isEdit ? 'Edit Your Profile' : 'Complete Your Profile'}</h4>
//         <p className="text-muted mb-4">
//           {isEdit 
//             ? 'Update your profile information to help employers find you.'
//             : 'Complete your profile to start applying for jobs.'
//           }
//         </p>

//         {error && <Alert variant="danger">{error}</Alert>}

//         <Form onSubmit={handleSubmit}>
//           <Row>
//             <Col md={6}>
//               <Form.Group className="mb-3">
//                 <Form.Label>Full Name *</Form.Label>
//                 <Form.Control
//                   type="text"
//                   name="fullName"
//                   value={formData.fullName}
//                   onChange={handleChange}
//                   required
//                   placeholder="Enter your full name"
//                 />
//               </Form.Group>
//             </Col>
//             <Col md={6}>
//               <Form.Group className="mb-3">
//                 <Form.Label>Phone Number</Form.Label>
//                 <Form.Control
//                   type="tel"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   placeholder="Enter your phone number"
//                 />
//               </Form.Group>
//             </Col>
//           </Row>

//           <Form.Group className="mb-3">
//             <Form.Label>Address</Form.Label>
//             <Form.Control
//               type="text"
//               name="address"
//               value={formData.address}
//               onChange={handleChange}
//               placeholder="Enter your location"
//             />
//           </Form.Group>

//           <Form.Group className="mb-3">
//             <Form.Label>Professional Summary</Form.Label>
//             <Form.Control
//               as="textarea"
//               rows={4}
//               name="summary"
//               value={formData.summary}
//               onChange={handleChange}
//               placeholder="Describe your professional background, experience, and career goals..."
//             />
//             <Form.Text className="text-muted">
//               This helps employers understand your qualifications and interests.
//             </Form.Text>
//           </Form.Group>

//           <Form.Group className="mb-4">
//             <Form.Label>Skills</Form.Label>
//             <Form.Control
//               as="textarea"
//               rows={3}
//               name="skills"
//               value={formData.skills}
//               onChange={handleChange}
//               placeholder="List your skills separated by commas (e.g., JavaScript, React, Project Management, Communication)"
//             />
//             <Form.Text className="text-muted">
//               Separate each skill with a comma for better searchability.
//             </Form.Text>
//           </Form.Group>

//           {/* Resume Upload Section */}
//           <Form.Group className="mb-4">
//             <Form.Label>Resume Upload</Form.Label>
            
//             {/* Current Resume Display */}
//             {(existingResume || resumeFile) && (
//               <div className="mb-3 p-3 border rounded bg-light">
//                 <div className="d-flex justify-content-between align-items-center">
//                   <div className="d-flex align-items-center">
//                     <span className="me-2 fs-5">
//                       {getFileIcon(resumeFile?.name || existingResume)}
//                     </span>
//                     <div>
//                       <div className="fw-semibold">
//                         {resumeFile?.name || 'Current Resume'}
//                       </div>
//                       {resumeFile && (
//                         <small className="text-muted">
//                           {formatFileSize(resumeFile.size)}
//                         </small>
//                       )}
//                     </div>
//                   </div>
//                   <Button
//                     variant="outline-danger"
//                     size="sm"
//                     onClick={removeResume}
//                   >
//                     Remove
//                   </Button>
//                 </div>
//               </div>
//             )}

//             {/* File Upload Input */}
//             <Form.Control
//               type="file"
//               accept=".pdf,.doc,.docx,.txt"
//               onChange={handleFileChange}
//               disabled={loading}
//             />
//             <Form.Text className="text-muted">
//               Upload your resume (PDF, DOC, DOCX, or TXT, max 5MB). 
//               {existingResume && !resumeFile && ' Current resume will be kept if no new file is selected.'}
//             </Form.Text>

//             {/* Upload Progress */}
//             {uploadProgress > 0 && uploadProgress < 100 && (
//               <div className="mt-2">
//                 <ProgressBar 
//                   now={uploadProgress} 
//                   label={`${uploadProgress}%`} 
//                   variant="primary"
//                   animated
//                 />
//                 <small className="text-muted">Uploading resume...</small>
//               </div>
//             )}
//           </Form.Group>

//           {/* Resume Tips */}
//           <Card className="bg-light border-0 mb-4">
//             <Card.Body className="py-3">
//               <h6 className="mb-2">Resume Tips:</h6>
//               <ul className="list-unstyled small mb-0">
//                 <li className="mb-1">✅ Use a professional file name</li>
//                 <li className="mb-1">✅ Ensure your contact information is up to date</li>
//                 <li className="mb-1">✅ Highlight relevant skills and experience</li>
//                 <li className="mb-1">✅ Keep it to 1-2 pages for best results</li>
//               </ul>
//             </Card.Body>
//           </Card>

//           <div className="d-flex gap-2">
//             <Button 
//               variant="primary" 
//               type="submit" 
//               disabled={loading}
//               className="d-flex align-items-center gap-2"
//             >
//               {loading ? (
//                 <>
//                   <div className="spinner-border spinner-border-sm" role="status">
//                     <span className="visually-hidden">Loading...</span>
//                   </div>
//                   {uploadProgress > 0 ? `Uploading... ${uploadProgress}%` : 'Saving...'}
//                 </>
//               ) : (
//                 <>
//                   <i className="bi bi-check-lg"></i>
//                   {isEdit ? 'Update Profile' : 'Complete Profile'}
//                 </>
//               )}
//             </Button>
//             {onSuccess && (
//               <Button 
//                 variant="outline-secondary" 
//                 onClick={() => onSuccess(null)}
//                 disabled={loading}
//               >
//                 Cancel
//               </Button>
//             )}
//           </div>
//         </Form>
//       </Card.Body>
//     </Card>
//   );
// };

// export default JobSeekerProfileForm;