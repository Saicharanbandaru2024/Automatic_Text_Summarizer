import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Account.css';

const Account = ({ user, onUpdateUser, onLogout }) => {
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: ''
  });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      onUpdateUser({
        ...user,
        name: formData.name,
        email: formData.email
      });
      
      setMessage('Profile updated successfully!');
      setIsEditing(false);
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to update profile. Please try again.');
    }
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    
    if (formData.newPassword !== formData.confirmNewPassword) {
      setMessage('New passwords do not match');
      return;
    }
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMessage('Password updated successfully!');
      setFormData(prev => ({
        ...prev,
        currentPassword: '',
        newPassword: '',
        confirmNewPassword: ''
      }));
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to update password. Please try again.');
    }
  };

  const handleDeleteAccount = async () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        onLogout();
        navigate('/');
      } catch (error) {
        setMessage('Failed to delete account. Please try again.');
      }
    }
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: '👤' },
    { id: 'security', label: 'Security', icon: '🔒' },
    { id: 'activity', label: 'Activity', icon: '📊' },
    { id: 'billing', label: 'Billing', icon: '💳' }
  ];

  return (
    <div className="account-container">
      <div className="account-background">
        <div className="account-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
      </div>

      <div className="account-content">
        <div className="account-sidebar">
          <div className="account-header">
            <div className="account-avatar">
              <img src={`https://ui-avatars.com/api/?name=${user?.name || 'User'}&background=667eea&color=fff&size=100`} alt="Avatar" />
              <div className="avatar-badge">✓</div>
            </div>
            <h2>{user?.name || 'User'}</h2>
            <p className="account-email">{user?.email || 'user@example.com'}</p>
            <div className="account-status">
              <span className="status-dot online"></span>
              <span>Premium Member</span>
            </div>
          </div>

          <nav className="account-nav">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="nav-icon">{tab.icon}</span>
                <span className="nav-label">{tab.label}</span>
              </button>
            ))}
          </nav>

          <button className="logout-btn" onClick={onLogout}>
            <span className="logout-icon">🚪</span>
            Logout
          </button>
        </div>

        <div className="account-main">
          {message && (
            <div className={`message ${message.includes('success') ? 'success' : 'error'}`}>
              {message}
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="tab-content">
              <h3>Profile Information</h3>
              <p className="tab-description">Update your personal information and profile details</p>
              
              <form className="account-form" onSubmit={handleProfileUpdate}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className="form-input"
                    />
                  </div>
                </div>
                
                <div className="form-actions">
                  {!isEditing ? (
                    <button type="button" className="btn-primary" onClick={() => setIsEditing(true)}>
                      Edit Profile
                    </button>
                  ) : (
                    <>
                      <button type="submit" className="btn-primary">Save Changes</button>
                      <button type="button" className="btn-secondary" onClick={() => setIsEditing(false)}>
                        Cancel
                      </button>
                    </>
                  )}
                </div>
              </form>

              <div className="account-stats">
                <h4>Account Statistics</h4>
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-value">127</div>
                    <div className="stat-label">Documents Summarized</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-value">45.2K</div>
                    <div className="stat-label">Words Processed</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-value">89%</div>
                    <div className="stat-label">Accuracy Rate</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-value">2.3s</div>
                    <div className="stat-label">Avg. Processing Time</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="tab-content">
              <h3>Security Settings</h3>
              <p className="tab-description">Manage your password and security preferences</p>
              
              <form className="account-form" onSubmit={handlePasswordUpdate}>
                <div className="form-group">
                  <label>Current Password</label>
                  <input
                    type="password"
                    name="currentPassword"
                    value={formData.currentPassword}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Enter current password"
                  />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>New Password</label>
                    <input
                      type="password"
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="Enter new password"
                    />
                  </div>
                  <div className="form-group">
                    <label>Confirm New Password</label>
                    <input
                      type="password"
                      name="confirmNewPassword"
                      value={formData.confirmNewPassword}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="Confirm new password"
                    />
                  </div>
                </div>
                
                <button type="submit" className="btn-primary">Update Password</button>
              </form>

              <div className="security-options">
                <h4>Two-Factor Authentication</h4>
                <div className="option-item">
                  <div className="option-info">
                    <h5>Enable 2FA</h5>
                    <p>Add an extra layer of security to your account</p>
                  </div>
                  <label className="toggle-switch">
                    <input type="checkbox" />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>

              <div className="danger-zone">
                <h4>Danger Zone</h4>
                <button className="btn-danger" onClick={handleDeleteAccount}>
                  Delete Account
                </button>
              </div>
            </div>
          )}

          {activeTab === 'activity' && (
            <div className="tab-content">
              <h3>Activity History</h3>
              <p className="tab-description">View your recent document summarization activity</p>
              
              <div className="activity-list">
                <div className="activity-item">
                  <div className="activity-icon">📄</div>
                  <div className="activity-details">
                    <h5>Annual Report 2024.pdf</h5>
                    <p>Summarized 2 hours ago • 15 pages • 2.3K words</p>
                  </div>
                  <div className="activity-status success">Completed</div>
                </div>
                <div className="activity-item">
                  <div className="activity-icon">📄</div>
                  <div className="activity-details">
                    <h5>Research Paper.docx</h5>
                    <p>Summarized 5 hours ago • 8 pages • 1.8K words</p>
                  </div>
                  <div className="activity-status success">Completed</div>
                </div>
                <div className="activity-item">
                  <div className="activity-icon">📄</div>
                  <div className="activity-details">
                    <h5>Meeting Notes.pdf</h5>
                    <p>Summarized yesterday • 3 pages • 850 words</p>
                  </div>
                  <div className="activity-status success">Completed</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="tab-content">
              <h3>Billing & Subscription</h3>
              <p className="tab-description">Manage your subscription and payment methods</p>
              
              <div className="billing-card">
                <div className="plan-info">
                  <h4>Current Plan: Premium</h4>
                  <p>$9.99/month • Renews on March 15, 2024</p>
                </div>
                <button className="btn-primary">Upgrade Plan</button>
              </div>

              <div className="payment-methods">
                <h4>Payment Methods</h4>
                <div className="payment-item">
                  <div className="payment-info">
                    <span className="payment-icon">💳</span>
                    <div>
                      <h5>Visa ending in 4242</h5>
                      <p>Expires 12/25</p>
                    </div>
                  </div>
                  <button className="btn-secondary">Remove</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Account;
