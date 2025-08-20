import React, { useState } from "react";
import {
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
} from "react-router-dom";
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
import VideoStreamingPage from "./components/video/VideoStreamingPage"

import SignIn from "./components/auth/SignInModal";
import SignUp from "./components/auth/SignUpModal";
const ProtectedRoute = ({ children, role }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/" />;
  }

  if (role && user.role !== role) {
    return <Navigate to="/" />;
  }

  return children;
};

const HomePage = () => {
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);

  return (
    <div className="min-h-screen  bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <Navbar setShowSignIn={setShowSignIn} setShowSignUp={setShowSignUp} />
      <Hero />
      <Features />
      <AboutUs />

      {/* <CourseContent /> */}
      <Testimonials />
      <CTA />
      <Footer />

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

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/dashboard/student"
            element={
              <ProtectedRoute role="student">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          {/* <Route
            path="/dashboard/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          /> */}
          <Route
            path="/sign-in"
            element={
              <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
                <SignIn routing="path" path="/sign-in" signUpUrl="/sign-up" />
              </div>
            }
          />
          <Route
            path="/sign-up"
            element={
              <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
                <SignUp routing="path" path="/sign-up" signInUrl="/sign-in" />
              </div>
            }
          />
          <Route path="/payments" element={<Payment />} />
          <Route path="/course-player" element={<VideoStreamingPage  />} />
          <Route
            path="/dashboard/admin"
            element={
              // <ProtectedRoute role="admin">
              <AdminDashboard />
              // </ProtectedRoute>
            }
          />{" "}
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
