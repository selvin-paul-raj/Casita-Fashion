import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Css/ProfilePage.css';

const ProfilePage = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  const [editMode, setEditMode] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    dateOfBirth: ''
  });

  const handleInputChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    // Check if all required fields are filled
    const requiredFields = ['name', 'email', 'phone', 'address', 'dateOfBirth'];
    const emptyFields = requiredFields.filter(field => !profileData[field].trim());
    
    if (emptyFields.length > 0) {
      alert('Please fill in all required fields: ' + emptyFields.join(', '));
      return;
    }
    
    setEditMode(false);
    // Here you would typically save to backend
    alert('Profile updated successfully!');
  };

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const renderProfileTab = () => (
    <div className="profile-content">
      <div className="profile-header">
        <div className="profile-avatar-large">
          {user?.name?.charAt(0).toUpperCase() || 'U'}
        </div>
        <div className="profile-info">
          <h2>{user?.name || 'User'}</h2>
          <p>{user?.email || 'user@example.com'}</p>
          <button 
            className="edit-btn"
            onClick={() => setEditMode(!editMode)}
          >
            {editMode ? 'Cancel' : 'Edit Profile'}
          </button>
        </div>
      </div>

      <div className="profile-form">
        <div className="form-row">
          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              name="name"
              value={profileData.name}
              onChange={handleInputChange}
              placeholder="Enter your full name"
              disabled={!editMode}
              required
            />
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={profileData.email}
              onChange={handleInputChange}
              placeholder="Enter your email address"
              disabled={!editMode}
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Phone Number *</label>
            <input
              type="tel"
              name="phone"
              value={profileData.phone}
              onChange={handleInputChange}
              placeholder="Enter your phone number"
              disabled={!editMode}
              required
            />
          </div>
          <div className="form-group">
            <label>Date of Birth *</label>
            <input
              type="date"
              name="dateOfBirth"
              value={profileData.dateOfBirth}
              onChange={handleInputChange}
              disabled={!editMode}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Address *</label>
          <textarea
            name="address"
            value={profileData.address}
            onChange={handleInputChange}
            placeholder="Enter your complete address"
            disabled={!editMode}
            rows="3"
            required
          />
        </div>

        {editMode && (
          <div className="form-actions">
            <button className="save-btn" onClick={handleSave}>
              Save Changes
            </button>
          </div>
        )}
      </div>
    </div>
  );

  const renderOrdersTab = () => (
    <div className="orders-content">
      <h3>My Orders</h3>
      <div className="orders-list">
        <div className="order-item">
          <div className="order-header">
            <span className="order-id">Order2025-001</span>
            <span className="order-status delivered">Delivered</span>
          </div>
          <div className="order-details">
            <p>Lipstick, Face Cream, Perfume</p>
            <p className="order-date">Ordered on: Jan 15, 2025</p>
            <p className="order-total">Total: ₹3,700</p>
          </div>
        </div>
        
        <div className="order-item">
          <div className="order-header">
            <span className="order-id"> Order-2025-002</span>
            <span className="order-status processing">Processing</span>
          </div>
          <div className="order-details">
            <p>Face Cream</p>
            <p className="order-date">Ordered on: Jan 20, 2025</p>
            <p className="order-total">Total: ₹1,200</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSettingsTab = () => (
    <div className="settings-content">
      <h3>Account Settings</h3>
      
      <div className="settings-section">
        <h4>Notifications</h4>
        <div className="setting-item">
          <label className="toggle-label">
            <input type="checkbox" defaultChecked />
            <span className="toggle-slider"></span>
            Email Notifications
          </label>
        </div>
        <div className="setting-item">
          <label className="toggle-label">
            <input type="checkbox" defaultChecked />
            <span className="toggle-slider"></span>
            SMS Notifications
          </label>
        </div>
      </div>

     <div>           </div>

      <div className="settings-section">
        <h4>Security</h4>
        <button className="change-password-btn">Change Password</button>
        <button className="delete-account-btn">Delete Account</button>
      </div>
    </div>
  );

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-sidebar">
          <div className="sidebar-header">
            <button className="back-btn" onClick={() => navigate('/')}>
              ← Back to Home
            </button>
            <h1>My Profile</h1>
          </div>
          
          <nav className="profile-nav">
            <button 
              className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <span>👤</span> Profile
            </button>
            <button 
              className={`nav-item ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              <span>📦</span> Orders
            </button>
            <button 
              className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              <span>⚙️</span> Settings
            </button>
          </nav>

          <button className="logout-btn" onClick={handleLogout}>
            <span>🚪</span> Logout
          </button>
        </div>

        <div className="profile-main">
          {activeTab === 'profile' && renderProfileTab()}
          {activeTab === 'orders' && renderOrdersTab()}
          {activeTab === 'settings' && renderSettingsTab()}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage; 