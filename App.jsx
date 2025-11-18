// App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import all page components
import LMSLandingPage from "./LMSLandingPage";
import LoginHub from './LoginHub';
import AdminLoginPage from './AdminLoginPage';
import LectureLoginPage from './LectureLoginPage';
import StudentLoginPage from './StudentLoginPage';
import AdminDashboard from './AdminDashboard'; // Import the AdminDashboard component

import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        {/* Existing Routes */}
        <Route path="/" element={<LMSLandingPage />} />
        <Route path="/login" element={<LoginHub />} />
        <Route path="/admin-login" element={<AdminLoginPage />} />
        <Route path="/lecture-login" element={<LectureLoginPage />} />
        <Route path="/student-login" element={<StudentLoginPage />} />

        {/* New Route for the Admin Dashboard */}
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;