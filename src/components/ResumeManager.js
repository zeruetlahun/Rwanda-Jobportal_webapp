import React, { useState } from "react";
import { Badge, Button, Form, Spinner } from "react-bootstrap";
import axios from "axios";

export default function ResumeSection({ profile }) {
  const [hasResume, setHasResume] = useState(!!profile.resumeFileName);
  const [resumeFileName, setResumeFileName] = useState(profile.resumeFileName || "");
  const [resumeUrl, setResumeUrl] = useState(profile.resumeUrl || "");
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!selectedFile) return alert("Please select a resume to upload");
    setUploading(true);

    try {
      // Step 1: Upload file to Spring Boot
      const formData = new FormData();
      formData.append("resume", selectedFile);
      const uploadRes = await axios.post("http://localhost:8080/api/resume/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const { fileName, fileUrl } = uploadRes.data;

      // Step 2: Update user resume info
      const updateRes = await axios.put(
        `http://localhost:8080/api/jobseekers/${profile.id}/resume`,
        { fileName, fileUrl }
      );

      setResumeFileName(fileName);
      setResumeUrl(fileUrl);
      setHasResume(true);
      alert("Resume uploaded and profile updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Upload failed, please try again");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="mt-3 pt-3 border-top">
      <strong>Resume:</strong>
      <div className="text-muted small">
        {hasResume ? (
          <div className="d-flex align-items-center justify-content-between">
            <span>
              <i className="bi bi-file-earmark-check text-success me-1"></i>
              {resumeFileName}
            </span>
            <div>
              <Badge bg="success" className="ms-2">Uploaded</Badge>
              <Button
                variant="outline-secondary"
                size="sm"
                href={`http://localhost:8080${resumeUrl}`}
                target="_blank"
                className="ms-2"
              >
                View
              </Button>
            </div>
          </div>
        ) : (
          <div className="d-flex align-items-center justify-content-between">
            <span>
              <i className="bi bi-file-earmark-x text-warning me-1"></i>
              No resume uploaded
            </span>
            <Badge bg="warning" className="ms-2">Required</Badge>
          </div>
        )}
      </div>

      <div className="mt-3">
        <Form.Group controlId="formFile" className="mb-2">
          <Form.Control type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} />
        </Form.Group>

        <Button
          variant={hasResume ? "primary" : "success"}
          size="sm"
          disabled={uploading}
          onClick={handleUpload}
        >
          {uploading ? (
            <>
              <Spinner animation="border" size="sm" /> Uploading...
            </>
          ) : hasResume ? (
            "Update Resume"
          ) : (
            "Upload Resume"
          )}
        </Button>
      </div>
    </div>
  );
}
