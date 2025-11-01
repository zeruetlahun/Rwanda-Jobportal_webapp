import api from './api';

export const emailService = {
  // Send verification email
  sendVerificationEmail: (email) => {
    return api.post('/auth/send-verification', { email });
  },

  // Verify email with token
  verifyEmail: (token) => {
    return api.post('/auth/verify-email', { token });
  },

  // Resend verification email
  resendVerification: (email) => {
    return api.post('/auth/resend-verification', { email });
  },

  // Send password reset email
  sendPasswordReset: (email) => {
    return api.post('/auth/forgot-password', { email });
  },

  // Reset password with token
  resetPassword: (token, newPassword) => {
    return api.post('/auth/reset-password', { token, newPassword });
  },

  // Send application confirmation
  sendApplicationConfirmation: (applicationId) => {
    return api.post('/email/application-confirmation', { applicationId });
  },

  // Send job alert
  sendJobAlert: (userId, jobs) => {
    return api.post('/email/job-alert', { userId, jobs });
  }
};