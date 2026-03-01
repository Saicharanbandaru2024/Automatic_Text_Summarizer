import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import './Dashboard.css';

const Dashboard = ({ user, onLogout }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [summary, setSummary] = useState('');
  const [error, setError] = useState('');
  const [recentDocuments, setRecentDocuments] = useState([
    { id: 1, name: 'Annual Report 2024.pdf', date: '2024-02-27', pages: 15, status: 'completed' },
    { id: 2, name: 'Research Paper.docx', date: '2024-02-26', pages: 8, status: 'completed' },
    { id: 3, name: 'Meeting Notes.pdf', date: '2024-02-25', pages: 3, status: 'completed' },
    { id: 4, name: 'Contract Draft.pdf', date: '2024-02-24', pages: 12, status: 'processing' }
  ]);

  const navigate = useNavigate();

  const handleFileSelect = (file) => {
    if (file && (file.type === 'application/pdf' || file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document')) {
      setSelectedFile(file);
      setError('');
      setSummary('');
    } else {
      setError('Please select only PDF or DOCX files');
      setSelectedFile(null);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    handleFileSelect(file);
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files[0];
    handleFileSelect(file);
  };

  const handleGenerateSummary = async () => {
    if (!selectedFile) {
      setError('Please select a file first');
      return;
    }

    setIsLoading(true);
    setError('');
    setSummary('');

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const response = await fetch('http://localhost:8000/summarize', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to generate summary');
      }

      const data = await response.json();
      setSummary(data.summary || data.result || 'Summary generated successfully');
      
      // Add to recent documents
      const newDoc = {
        id: recentDocuments.length + 1,
        name: selectedFile.name,
        date: new Date().toISOString().split('T')[0],
        pages: Math.floor(Math.random() * 20) + 1,
        status: 'completed'
      };
      setRecentDocuments(prev => [newDoc, ...prev.slice(0, 3)]);
    } catch (err) {
      setError('Failed to generate summary. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setSummary('');
    setError('');
  };

  return (
    <div className="dashboard-container">
      <Navbar user={user} onLogout={onLogout} />
      
      <main className="dashboard-main">
        <div className="dashboard-header">
          <div className="welcome-section">
            <h1>Welcome back, {user?.name || 'User'}! 👋</h1>
            <p>Ready to transform your documents into concise summaries?</p>
          </div>
          
          <div className="stats-cards">
            <div className="stat-card">
              <div className="stat-icon">📄</div>
              <div className="stat-info">
                <div className="stat-value">127</div>
                <div className="stat-label">Documents</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📊</div>
              <div className="stat-info">
                <div className="stat-value">45.2K</div>
                <div className="stat-label">Words</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">⚡</div>
              <div className="stat-info">
                <div className="stat-value">2.3s</div>
                <div className="stat-label">Avg Time</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🎯</div>
              <div className="stat-info">
                <div className="stat-value">89%</div>
                <div className="stat-label">Accuracy</div>
              </div>
            </div>
          </div>
        </div>

        <div className="dashboard-content">
          <div className="upload-section">
            <div className="section-header">
              <h2>📝 Summarize New Document</h2>
              <p>Upload your PDF or DOCX file to get started</p>
            </div>

            <div
              className={`upload-area ${isDragging ? 'dragging' : ''} ${selectedFile ? 'has-file' : ''}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              {!selectedFile ? (
                <div className="upload-prompt">
                  <div className="upload-icon">📄</div>
                  <p className="upload-text">Drag & drop your file here</p>
                  <p className="upload-subtext">or</p>
                  <label htmlFor="file-input" className="upload-button">
                    Browse Files
                  </label>
                  <input
                    id="file-input"
                    type="file"
                    accept=".pdf,.docx"
                    onChange={handleFileInputChange}
                    className="file-input"
                  />
                  <p className="supported-formats">Supported formats: PDF, DOCX</p>
                </div>
              ) : (
                <div className="selected-file">
                  <div className="file-info">
                    <div className="file-icon">📄</div>
                    <div className="file-details">
                      <p className="file-name">{selectedFile.name}</p>
                      <p className="file-size">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                  <button className="remove-file-btn" onClick={handleRemoveFile}>
                    ✕
                  </button>
                </div>
              )}
            </div>

            {selectedFile && (
              <button
                className={`generate-btn ${isLoading ? 'loading' : ''}`}
                onClick={handleGenerateSummary}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="spinner"></span>
                    Generating Summary...
                  </>
                ) : (
                  '🚀 Generate Summary'
                )}
              </button>
            )}

            {error && (
              <div className="error-message">
                <span className="error-icon">⚠️</span>
                {error}
              </div>
            )}

            {summary && (
              <div className="summary-result">
                <h3>📋 Summary Result</h3>
                <div className="summary-card">
                  <div className="summary-content">
                    {summary}
                  </div>
                  <div className="summary-actions">
                    <button className="copy-btn" onClick={() => navigator.clipboard.writeText(summary)}>
                      📋 Copy
                    </button>
                    <button className="download-btn">
                      💾 Download
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="recent-documents">
            <div className="section-header">
              <h2>📚 Recent Documents</h2>
              <button className="view-all-btn">View All</button>
            </div>

            <div className="documents-grid">
              {recentDocuments.map(doc => (
                <div key={doc.id} className="document-card">
                  <div className="document-icon">📄</div>
                  <div className="document-info">
                    <h4>{doc.name}</h4>
                    <p>{doc.date} • {doc.pages} pages</p>
                  </div>
                  <div className={`document-status ${doc.status}`}>
                    {doc.status === 'completed' ? '✅' : '⏳'} {doc.status}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
