import React, { createContext, useState, useContext, useEffect } from 'react';
import { Toast, ToastContainer } from 'react-bootstrap';
import { useAuth } from './AuthContext';

const NotificationContext = createContext();

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within NotificationProvider');
  }
  return context;
};

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const { user, isAuthenticated } = useAuth();

  const addNotification = (notification) => {
    const id = Date.now();
    const newNotification = {
      id,
      ...notification,
      timestamp: new Date(),
      read: false
    };
    
    setNotifications(prev => [newNotification, ...prev.slice(0, 9)]); // Keep last 10
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      removeNotification(id);
    }, 5000);
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  const clearAll = () => {
    setNotifications([]);
  };

  // Simulate real-time notifications (replace with WebSocket in production)
  useEffect(() => {
    if (!isAuthenticated) return;

    const interval = setInterval(() => {
      // Simulate random notifications for demo
      if (Math.random() > 0.8) {
        const types = ['JOB_ALERT', 'APPLICATION_UPDATE', 'NEW_MESSAGE'];
        const messages = {
          JOB_ALERT: 'New jobs matching your profile are available!',
          APPLICATION_UPDATE: 'Your application status has been updated',
          NEW_MESSAGE: 'You have a new message from an employer'
        };
        
        const type = types[Math.floor(Math.random() * types.length)];
        addNotification({
          type,
          title: type.replace('_', ' '),
          message: messages[type],
          variant: 'info'
        });
      }
    }, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, [isAuthenticated]);

  const value = {
    notifications,
    addNotification,
    removeNotification,
    markAsRead,
    markAllAsRead,
    clearAll,
    unreadCount: notifications.filter(n => !n.read).length
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <NotificationToastContainer />
    </NotificationContext.Provider>
  );
};

const NotificationToastContainer = () => {
  const { notifications, removeNotification } = useNotifications();

  return (
    <ToastContainer 
      position="top-end" 
      className="p-3"
      style={{ zIndex: 1055 }}
    >
      {notifications.map(notification => (
        <Toast
          key={notification.id}
          onClose={() => removeNotification(notification.id)}
          delay={5000}
          autohide
          bg={notification.variant}
        >
          <Toast.Header>
            <strong className="me-auto">{notification.title}</strong>
            <small>{new Date(notification.timestamp).toLocaleTimeString()}</small>
          </Toast.Header>
          <Toast.Body className={notification.variant === 'dark' ? 'text-white' : ''}>
            {notification.message}
          </Toast.Body>
        </Toast>
      ))}
    </ToastContainer>
  );
};