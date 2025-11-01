import axios from 'axios';

const API_BASE_URL = 'https://rwandajobportalbackend.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getCurrentUser: () => api.get('/auth/me'),
  googleAuth: (data) => {
    return api.post('/auth/google', data);
  },
};

// Users API
export const usersAPI = {
  getAll: () => api.get('/users/find-all'),
  getById: (id) => api.get(`/users/find/${id}`),
  getByEmail: (email) => api.get(`/users/find-by-email/${email}`),
  create: (user) => api.post('/users/create', user),
  update: (id, user) => api.put(`/users/update/${id}`, user),
  delete: (id) => api.delete(`/users/delete/${id}`),
  updateStatus: (id, isActive) => api.patch(`/users/update-status/${id}`, isActive),
};

// Jobs API
export const jobsAPI = {
  getAll: () => api.get('/jobs/find-all'),
  getActive: () => api.get('/jobs/find-active'),
  getById: (id) => api.get(`/jobs/find/${id}`),
  getByEmployer: (employerId) => api.get(`/jobs/find-by-employer/${employerId}`),
  search: (keyword) => api.get(`/jobs/search?keyword=${keyword}`),
  create: (job) => api.post('/jobs/create', job),
  update: (id, job) => api.put(`/jobs/update/${id}`, job),
  delete: (id) => api.delete(`/jobs/delete/${id}`),
  updateStatus: (id, isActive) => api.patch(`/jobs/update-status/${id}`, isActive),
};

// Employers API
export const employersAPI = {
  getAll: () => api.get('/employers/find-all'),
  getById: (id) => api.get(`/employers/find/${id}`),
  getByUserId: (userId) => api.get(`/employers/find-by-user/${userId}`),
  getVerified: () => api.get('/employers/find-verified'),
  create: (employer) => api.post('/employers/create', employer),
  update: (id, employer) => api.put(`/employers/update/${id}`, employer),
  delete: (id) => api.delete(`/employers/delete/${id}`),
  updateVerification: (id, verified) => api.patch(`/employers/update-verification/${id}`, verified),
};

// Applications API
export const applicationsAPI = {
  getAll: () => api.get('/applications/find-all'),
  getById: (id) => api.get(`/applications/find/${id}`),
  getByJobSeeker: (jobSeekerId) => api.get(`/applications/find-by-jobseeker/${jobSeekerId}`),
  getByEmployer: (employerId) => api.get(`/applications/find-by-employer/${employerId}`),
  getByJobId: (jobId) => api.get(`/applications/find-by-job/${jobId}`),
  
  // Check if job seeker has already applied to a specific job
  checkDuplicate: (jobSeekerId, jobId) => api.get(`/applications/check-duplicate?jobSeekerId=${jobSeekerId}&jobId=${jobId}`),
  
  // Get applications by job seeker and job (for specific check)
  getByJobSeekerAndJob: (jobSeekerId, jobId) => api.get(`/applications/find-by-jobseeker-and-job?jobSeekerId=${jobSeekerId}&jobId=${jobId}`),
  
  create: (application) => api.post('/applications/create', application),
  updateStatus: (id, status) => api.put(`/applications/update-status/${id}`, { status }),
  delete: (id) => api.delete(`/applications/delete/${id}`),
};

// Job Seekers API
export const jobSeekersAPI = {
  getAll: () => api.get('/job-seekers/find-all'),
  getById: (id) => api.get(`/job-seekers/find/${id}`),
  getByUserId: (userId) => api.get(`/job-seekers/find-by-user/${userId}`),
  
  // Check if job seeker exists for user
  checkExists: (userId) => api.get(`/job-seekers/check-exists/${userId}`),
  
  create: (jobSeeker) => api.post('/job-seekers/create', jobSeeker),
  update: (id, jobSeeker) => api.put(`/job-seekers/update/${id}`, jobSeeker),
  delete: (id) => api.delete(`/job-seekers/delete/${id}`),
};

// Admins API
export const adminsAPI = {
  getAll: () => api.get('/admins/find-all'),
  getById: (id) => api.get(`/admins/find/${id}`),
  getByUserId: (userId) => api.get(`/admins/find-by-user/${userId}`),
  getByRole: (role) => api.get(`/admins/find-by-role/${role}`),
  create: (admin) => api.post('/admins/create', admin),
  update: (id, admin) => api.put(`/admins/update/${id}`, admin),
  delete: (id) => api.delete(`/admins/delete/${id}`),
};

export default api;