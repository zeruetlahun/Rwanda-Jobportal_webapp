import React, { useState } from 'react';
import { NavDropdown, Badge, ListGroup, Button } from 'react-bootstrap';
import { useNotifications } from '../context/NotificationContext';

const NotificationBell = () => {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const [show, setShow] = useState(false);

  const handleMarkAsRead = (id, e) => {
    e.stopPropagation();
    markAsRead(id);
  };

  const unreadNotifications = notifications.filter(n => !n.read);
  const readNotifications = notifications.filter(n => n.read);

  return (
    <NavDropdown
      title={
        <>
          <i className="bi bi-bell"></i>
          {unreadCount > 0 && (
            <Badge bg="danger" className="ms-1" style={{ fontSize: '0.6em' }}>
              {unreadCount}
            </Badge>
          )}
        </>
      }
      align="end"
      show={show}
      onToggle={setShow}
      className="notification-dropdown"
    >
      <NavDropdown.Header>
        <div className="d-flex justify-content-between align-items-center">
          <span>Notifications</span>
          {unreadCount > 0 && (
            <Button
              variant="link"
              size="sm"
              className="p-0 text-decoration-none"
              onClick={markAllAsRead}
            >
              Mark all as read
            </Button>
          )}
        </div>
      </NavDropdown.Header>

      <div style={{ maxHeight: '400px', overflowY: 'auto', width: '350px' }}>
        {notifications.length === 0 ? (
          <NavDropdown.ItemText className="text-center text-muted py-3">
            No notifications
          </NavDropdown.ItemText>
        ) : (
          <>
            {unreadNotifications.length > 0 && (
              <ListGroup variant="flush">
                {unreadNotifications.map(notification => (
                  <ListGroup.Item
                    key={notification.id}
                    action
                    className="border-0"
                    onClick={() => setShow(false)}
                  >
                    <div className="d-flex justify-content-between align-items-start">
                      <div className="flex-grow-1">
                        <div className="fw-bold small">{notification.title}</div>
                        <div className="small text-muted">{notification.message}</div>
                        <div className="text-muted" style={{ fontSize: '0.7em' }}>
                          {new Date(notification.timestamp).toLocaleTimeString()}
                        </div>
                      </div>
                      <Button
                        variant="link"
                        size="sm"
                        className="p-0 ms-2 text-decoration-none"
                        onClick={(e) => handleMarkAsRead(notification.id, e)}
                      >
                        <i className="bi bi-check-lg"></i>
                      </Button>
                    </div>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            )}

            {readNotifications.length > 0 && (
              <>
                <NavDropdown.Divider />
                <ListGroup variant="flush">
                  {readNotifications.map(notification => (
                    <ListGroup.Item
                      key={notification.id}
                      action
                      className="border-0 opacity-75"
                      onClick={() => setShow(false)}
                    >
                      <div>
                        <div className="small">{notification.title}</div>
                        <div className="small text-muted">{notification.message}</div>
                        <div className="text-muted" style={{ fontSize: '0.7em' }}>
                          {new Date(notification.timestamp).toLocaleTimeString()}
                        </div>
                      </div>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </>
            )}
          </>
        )}
      </div>

      <NavDropdown.Divider />
      <NavDropdown.Item 
        className="text-center"
        onClick={() => setShow(false)}
      >
        View All Notifications
      </NavDropdown.Item>
    </NavDropdown>
  );
};

export default NotificationBell;