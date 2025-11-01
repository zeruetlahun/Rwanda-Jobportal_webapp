import React, { useState, useRef } from 'react';
import { Form, Button, ProgressBar, Alert } from 'react-bootstrap';

const FileUpload = ({ onFileUpload, acceptedTypes = '.pdf,.doc,.docx', maxSize = 5 * 1024 * 1024 }) => {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const validateFile = (file) => {
    const allowedExtensions = acceptedTypes.split(',').map(ext => ext.trim());
    const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
    
    if (!allowedExtensions.includes(fileExtension)) {
      throw new Error(`Please upload a file with one of these formats: ${acceptedTypes}`);
    }

    if (file.size > maxSize) {
      throw new Error(`File size must be less than ${maxSize / (1024 * 1024)}MB`);
    }

    return true;
  };

  const handleFileSelect = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setError('');
    setProgress(0);

    try {
      validateFile(file);
      setUploading(true);

      // Simulate file upload with progress
      const chunkSize = 1024 * 1024; // 1MB chunks
      const totalChunks = Math.ceil(file.size / chunkSize);
      
      for (let chunk = 0; chunk < totalChunks; chunk++) {
        const start = chunk * chunkSize;
        const end = Math.min(start + chunkSize, file.size);
        const chunkData = file.slice(start, end);
        
        // Simulate upload delay
        await new Promise(resolve => setTimeout(resolve, 100));
        
        const currentProgress = Math.round(((chunk + 1) / totalChunks) * 100);
        setProgress(currentProgress);
      }

      // Create file object with metadata
      const fileData = {
        name: file.name,
        size: file.size,
        type: file.type,
        lastModified: file.lastModified,
        url: URL.createObjectURL(file) // For preview
      };

      onFileUpload(fileData);
      
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
      setProgress(0);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    event.currentTarget.classList.add('bg-light');
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    event.currentTarget.classList.remove('bg-light');
  };

  const handleDrop = (event) => {
    event.preventDefault();
    event.currentTarget.classList.remove('bg-light');
    
    const files = event.dataTransfer.files;
    if (files.length > 0) {
      const syntheticEvent = {
        target: { files }
      };
      handleFileSelect(syntheticEvent);
    }
  };

  return (
    <div className="file-upload-container">
      <Form.Group>
        <Form.Label>Upload Resume</Form.Label>
        
        <div
          className="border border-dashed rounded p-4 text-center"
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          style={{ 
            borderStyle: 'dashed', 
            cursor: uploading ? 'not-allowed' : 'pointer',
            opacity: uploading ? 0.6 : 1
          }}
          onClick={() => !uploading && fileInputRef.current?.click()}
        >
          {uploading ? (
            <div>
              <i className="bi bi-cloud-upload fs-1 text-primary"></i>
              <p className="mt-2">Uploading... {progress}%</p>
              <ProgressBar 
                now={progress} 
                className="mt-2" 
                style={{ height: '6px' }}
              />
            </div>
          ) : (
            <div>
              <i className="bi bi-cloud-arrow-up fs-1 text-muted"></i>
              <p className="mt-2 mb-1">
                <strong>Click to upload</strong> or drag and drop
              </p>
              <p className="text-muted small mb-0">
                {acceptedTypes.toUpperCase()} (Max {maxSize / (1024 * 1024)}MB)
              </p>
            </div>
          )}
        </div>

        <Form.Control
          ref={fileInputRef}
          type="file"
          accept={acceptedTypes}
          onChange={handleFileSelect}
          disabled={uploading}
          style={{ display: 'none' }}
        />
      </Form.Group>

      {error && (
        <Alert variant="danger" className="mt-2 small">
          {error}
        </Alert>
      )}
    </div>
  );
};

export default FileUpload;