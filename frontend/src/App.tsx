import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import ProtectedRoute from './components/Common/ProtectedRoute';
import Navbar from './components/Common/Navbar';
import LandingPage from './pages/LandingPage';

import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';

import Dashboard from './pages/User/Dashboard';
import Profile from './pages/User/Profile';
import ResumeUpload from './pages/User/ResumeUpload';
import CareerRecommendations from './pages/User/CareerRecommendations';
import JobBoard from './pages/User/JobBoard';
import JobMatching from './pages/User/JobMatching';
import JobDetail from './pages/User/JobDetail';
import JobComparison from './components/User/JobComparison';
import Roadmaps from './pages/User/Roadmaps';
import RoadmapDetail from './pages/User/RoadmapDetail';
import Analysis from './pages/User/Analysis';
import Chat from './pages/User/Chat';

import JobFitPrototypePage from './pages/prototype/JobFitPrototypePage';
import AnalyzeJDPage from './pages/phase2/AnalyzeJDPage';
import MatchUserJobPage from './pages/phase2/MatchUserJobPage';
import RecommendJobsPage from './pages/phase2/RecommendJobsPage';
import RoadmapPage from './pages/phase2/RoadmapPage';

import RecruiterDashboard from './pages/Recruiter/Dashboard';
import CreateJobEnhanced from './pages/Recruiter/CreateJobEnhanced';
import ManageJobs from './pages/Recruiter/ManageJobs';

const HomePage = () => {
  const { isAuthenticated, isUser, isRecruiter } = useAuth();

  if (!isAuthenticated) {
    return <LandingPage />;
  }

  if (isUser) {
    return <Navigate to="/dashboard" replace />;
  }

  if (isRecruiter) {
    return <Navigate to="/recruiter/dashboard" replace />;
  }

  return <Navigate to="/login" replace />;
};

const ConditionalNavbar = () => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  // Don't show navbar on landing page when not authenticated
  if (!isAuthenticated && location.pathname === '/') {
    return null;
  }

  return <Navbar />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-b from-black via-[#020617] to-black">
          <ConditionalNavbar />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            {/* Week-1 CSV/JSON prototype (FastAPI on port 8002) — no auth for easy local demos */}
            <Route path="/prototype/job-fit" element={<JobFitPrototypePage />} />
            <Route path="/phase2/analyze-jd" element={<AnalyzeJDPage />} />
            <Route path="/phase2/match" element={<MatchUserJobPage />} />
            <Route path="/phase2/recommend-jobs" element={<RecommendJobsPage />} />
            <Route path="/phase2/roadmap" element={<RoadmapPage />} />

            <Route
              path="/dashboard"
              element={
                <ProtectedRoute userType="user">
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute userType="user">
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/resume"
              element={
                <ProtectedRoute userType="user">
                  <ResumeUpload />
                </ProtectedRoute>
              }
            />
            <Route
              path="/recommendations"
              element={
                <ProtectedRoute userType="user">
                  <CareerRecommendations />
                </ProtectedRoute>
              }
            />
            <Route
              path="/jobs"
              element={
                <ProtectedRoute userType="user">
                  <JobBoard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/job-matching"
              element={
                <ProtectedRoute userType="user">
                  <JobMatching />
                </ProtectedRoute>
              }
            />
            <Route
              path="/jobs/:id"
              element={
                <ProtectedRoute userType="user">
                  <JobDetail />
                </ProtectedRoute>
              }
            />
            <Route
              path="/roadmaps"
              element={
                <ProtectedRoute userType="user">
                  <Roadmaps />
                </ProtectedRoute>
              }
            />
            <Route
              path="/roadmaps/:id"
              element={
                <ProtectedRoute userType="user">
                  <RoadmapDetail />
                </ProtectedRoute>
              }
            />
            <Route
              path="/analysis"
              element={
                <ProtectedRoute userType="user">
                  <Analysis />
                </ProtectedRoute>
              }
            />
            <Route
              path="/chat"
              element={
                <ProtectedRoute userType="user">
                  <Chat />
                </ProtectedRoute>
              }
            />
            <Route
              path="/compare-jobs"
              element={
                <ProtectedRoute userType="user">
                  <JobComparison />
                </ProtectedRoute>
              }
            />

            <Route
              path="/recruiter/dashboard"
              element={
                <ProtectedRoute userType="recruiter">
                  <RecruiterDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/recruiter/create-job"
              element={
                <ProtectedRoute userType="recruiter">
                  <CreateJobEnhanced />
                </ProtectedRoute>
              }
            />
            <Route
              path="/recruiter/jobs"
              element={
                <ProtectedRoute userType="recruiter">
                  <ManageJobs />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
