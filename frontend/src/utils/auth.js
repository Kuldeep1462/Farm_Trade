import React from 'react';

/**
 * Authentication Helper Functions
 * 
 * These utilities help manage user authentication state
 */

// Check if user is logged in
export const isAuthenticated = () => {
  return localStorage.getItem('userType') !== null;
};

// Check if user is admin
export const isAdmin = () => {
  return localStorage.getItem('userType') === 'admin';
};

// Check if user is farmer
export const isFarmer = () => {
  return localStorage.getItem('userType') === 'farmer';
};

// Get current user type
export const getUserType = () => {
  return localStorage.getItem('userType');
};

// Get current username
export const getUsername = () => {
  return localStorage.getItem('username');
};

// Login function
export const login = (userType, username) => {
  localStorage.setItem('userType', userType);
  localStorage.setItem('username', username);
};

// Logout function
export const logout = () => {
  localStorage.removeItem('userType');
  localStorage.removeItem('username');
};

// Get user display info
export const getUserInfo = () => {
  const userType = getUserType();
  const username = getUsername();
  
  if (!userType || !username) {
    return null;
  }
  
  return {
    type: userType,
    username: username,
    icon: userType === 'admin' ? '🔐' : '👨‍🌾',
    displayName: userType === 'admin' ? 'Administrator' : 'Farmer'
  };
};

export default {
  isAuthenticated,
  isAdmin,
  isFarmer,
  getUserType,
  getUsername,
  login,
  logout,
  getUserInfo
};
