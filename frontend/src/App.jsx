import React, { useEffect, useState } from "react";
import {
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
} from "react-router-dom";
import EnrolledStudents from "./components/admin/EnrolledStudents";
import SignInModal from "./components/auth/SignInModal";
import SignUpModal from "./components/auth/SignUpModal";
import { AuthProvider, useAuth } from "./components/context/AuthContext";
import AdminDashboard from "./components/dashboard/AdminDashboard";
import Payment from "./components/dashboard/Payment";
import StudentDashboard from "./components/dashboard/StudentDashboard";
import AboutUs from "./components/home/AboutUs";
import CTA from "./components/home/CTA";
import Features from "./components/home/Features";
import Footer from "./components/home/Footer";
import Hero from "./components/home/Hero";
import Navbar from "./components/home/Navbar";
import Testimonials from "./components/home/Testimonials";
import VideoStreamingPage from "./components/video/VideoStreamingPage";
import Dashboard from "./components/admin/Dashboard";
import MyCourses from "./components/admin/MyCources";
import CommingSoon from "./components/admin/CommingSoon";

// Protected Route Component
const ProtectedRoute = ({ children, role }) => {
  const { user, loading } = useAuth();
  
  // Show loading spinner while checking authentication
  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  // Redirect to home if not authenticated
  if (!user) {
    return <Navigate to="/" replace />;
  }

  // Redirect to home if user doesn't have required role
  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
};

// Home Page Component
const HomePage = () => {
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const { user } = useAuth();

  // Redirect authenticated users to their dashboard
  useEffect(() => {
    if (user) {
      // You can customize this redirect logic based on your needs
      if (user.role === 'student') {
        // Could redirect to student dashboard, but keeping on home for now
      } else if (user.role === 'educator') {
        // Could redirect to admin dashboard, but keeping on home for now
      }
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Navbar setShowSignIn={setShowSignIn} setShowSignUp={setShowSignUp} />
      <Hero />
      <Features />
      <AboutUs />
      <Testimonials />
      <CTA />
      <Footer />

      {/* Authentication Modals */}
      <SignInModal
        isOpen={showSignIn}
        onClose={() => setShowSignIn(false)}
        onSwitchToSignUp={() => {
          setShowSignIn(false);
          setShowSignUp(true);
        }}
      />

      <SignUpModal
        isOpen={showSignUp}
        onClose={() => setShowSignUp(false)}
        onSwitchToSignIn={() => {
          setShowSignUp(false);
          setShowSignIn(true);
        }}
      />
    </div>
  );
};

// Sign In Page Component
const SignInPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <SignInModal 
        routing="path" 
        path="/sign-in" 
        signUpUrl="/sign-up"
        isOpen={true}
        onClose={() => {}}
      />
    </div>
  );
};

// Sign Up Page Component  
const SignUpPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <SignUpModal 
        routing="path" 
        path="/sign-up" 
        signInUrl="/sign-in"
        isOpen={true}
        onClose={() => {}}
      />
    </div>
  );
};

// Main App Component
function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/sign-in" element={<SignInPage />} />
          <Route path="/sign-up" element={<SignUpPage />} />
          
          {/* Protected Student Routes */}
          <Route
            path="/dashboard/student"
            element={
              <ProtectedRoute role="student">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          
          {/* Protected Admin/Educator Routes */}
          <Route
            path="/dashboard/admin"
            element={
              <ProtectedRoute role="educator">
                <AdminDashboard />
              </ProtectedRoute>
            }
          >
              <Route path="enrolled-students" element={<EnrolledStudents />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="mycourses" element={<MyCourses />} />
              <Route path="commingsoon" element={<CommingSoon />} />

          </Route>


          
          {/* <Route
            path="/enrolled-students"
            element={
              <ProtectedRoute role="educator">
                <EnrolledStudents />
              </ProtectedRoute>
            }
          /> */}
          
          {/* Protected General Routes (any authenticated user) */}
          <Route
            path="/payments"
            element={
              <ProtectedRoute>
                <Payment />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/course-player"
            element={
              <ProtectedRoute>
                <VideoStreamingPage />
              </ProtectedRoute>
            }
          />
          
          {/* Catch-all route for 404 */}
          <Route 
            path="*" 
            element={
              <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center">
                  <h1 className="text-4xl font-bold text-gray-800 mb-4">404</h1>
                  <p className="text-gray-600 mb-4">Page not found</p>
                  <a href="/" className="text-blue-600 hover:underline">Go back home</a>
                </div>
              </div>
            } 
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;