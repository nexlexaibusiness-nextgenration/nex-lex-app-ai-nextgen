// src/pages/Settings.jsx
import React, { useState, useEffect } from 'react';
import { auth } from '../firebase/firebase-init'; // Import auth
import { updateProfile, updatePassword, reauthenticateWithCredential, EmailAuthProvider } from 'firebase/auth'; // Import Firebase Auth methods

function Settings() {
  const [user, setUser] = useState(null); // To store the current authenticated user object
  const [displayName, setDisplayName] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [currentPasswordForReauth, setCurrentPasswordForReauth] = useState(''); // For reauthentication
  const [message, setMessage] = useState(''); // For feedback messages

  useEffect(() => {
    // Get the current user when the component mounts
    const currentUser = auth.currentUser;
    if (currentUser) {
      setUser(currentUser);
      setDisplayName(currentUser.displayName || currentUser.email.split('@')[0]); // Default display name if none set
    }
  }, []);

  // Handle Display Name update
  const handleUpdateDisplayName = async (e) => {
    e.preventDefault();
    setMessage(''); // Clear previous messages
    if (user && displayName.trim() !== '') {
      try {
        await updateProfile(user, { displayName: displayName });
        setMessage('Display name updated successfully!');
        // Re-fetch user to ensure local state is updated (Firebase does this automatically but good practice)
        await user.reload(); // Reload user data
        setUser(auth.currentUser); // Update user state with reloaded data
      } catch (error) {
        console.error("Error updating display name:", error);
        setMessage(`Error updating display name: ${error.message}`);
      }
    }
  };

  // Handle Password update
  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    setMessage(''); // Clear previous messages

    if (!newPassword || newPassword !== confirmPassword) {
      setMessage('New passwords do not match or are empty.');
      return;
    }
    if (newPassword.length < 6) {
      setMessage('Password should be at least 6 characters.');
      return;
    }

    if (user) {
      // Firebase requires reauthentication for sensitive operations like password change
      try {
        const credential = EmailAuthProvider.credential(user.email, currentPasswordForReauth);
        await reauthenticateWithCredential(user, credential);
        await updatePassword(user, newPassword);
        setMessage('Password updated successfully!');
        setNewPassword('');
        setConfirmPassword('');
        setCurrentPasswordForReauth('');
      } catch (error) {
        console.error("Error updating password:", error);
        if (error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
          setMessage('Incorrect current password. Please try again.');
        } else if (error.code === 'auth/requires-recent-login') {
          setMessage('This operation is sensitive and requires recent authentication. Please log out and log in again, then try to change your password.');
        } else {
          setMessage(`Error updating password: ${error.message}`);
        }
      }
    }
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen themed-bg-page themed-text-primary">
        Please log in to view your profile settings.
      </div>
    );
  }

  return (
    <div className="p-6 themed-bg-page themed-text-primary min-h-screen pt-20"> {/* pt-20 for navbar */}
      <div className="max-w-xl mx-auto themed-bg-surface p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold mb-6 text-center">User Profile Settings</h1>

        {message && (
          <div className={`p-3 mb-4 rounded-md text-center ${message.includes('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
            {message}
          </div>
        )}

        {/* Display Basic User Info */}
        <div className="mb-8 p-4 border rounded-md themed-border-light themed-bg-surface-accent">
          <h2 className="text-xl font-semibold mb-2">Your Information</h2>
          <p className="mb-1"><strong>Email:</strong> {user.email}</p>
          <p><strong>Display Name:</strong> {user.displayName || 'Not Set'}</p>
        </div>

        {/* Update Display Name Form */}
        <form onSubmit={handleUpdateDisplayName} className="mb-8 p-6 border rounded-md themed-border-light">
          <h2 className="text-xl font-semibold mb-4">Update Display Name</h2>
          <div className="mb-4">
            <label htmlFor="displayName" className="block text-sm font-medium themed-text-secondary">New Display Name</label>
            <input
              type="text"
              id="displayName"
              name="displayName"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 themed-input-bg themed-text-primary"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white themed-bg-primary hover:themed-bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Update Display Name
          </button>
        </form>

        {/* Update Password Form */}
        <form onSubmit={handleUpdatePassword} className="p-6 border rounded-md themed-border-light">
          <h2 className="text-xl font-semibold mb-4">Change Password</h2>
          <div className="mb-4">
            <label htmlFor="currentPassword" className="block text-sm font-medium themed-text-secondary">Current Password (Required for security)</label>
            <input
              type="password"
              id="currentPassword"
              name="currentPassword"
              value={currentPasswordForReauth}
              onChange={(e) => setCurrentPasswordForReauth(e.target.value)}
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 themed-input-bg themed-text-primary"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="newPassword" className="block text-sm font-medium themed-text-secondary">New Password</label>
            <input
              type="password"
              id="newPassword"
              name="newPassword"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 themed-input-bg themed-text-primary"
            />
          </div>
          <div className="mb-4">
            <label htmlFor="confirmNewPassword" className="block text-sm font-medium themed-text-secondary">Confirm New Password</label>
            <input
              type="password"
              id="confirmNewPassword"
              name="confirmNewPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 themed-input-bg themed-text-primary"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white themed-bg-primary hover:themed-bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Change Password
          </button>
        </form>
      </div>
    </div>
  );
}

export default Settings;

