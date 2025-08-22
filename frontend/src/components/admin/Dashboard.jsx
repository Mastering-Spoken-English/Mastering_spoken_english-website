import React, { useEffect, useState } from "react";

const Dashboard = () => {
  // Try to get cached data from localStorage if available
  const cachedData = localStorage.getItem("dashboardData");
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const initialData = cachedData
    ? JSON.parse(cachedData)
    : {
        totalEarnings: 0,
        totalCourses: 0,
        totalStudents: 0,
        enrolledStudentsData: [],
      };

  const [dashboardData, setDashboardData] = useState(initialData);
  const [loading, setLoading] = useState(!cachedData); // Don't load if we have cached data
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(
    localStorage.getItem("dashboardLastUpdated") || null
  );

  useEffect(() => {
    // Only fetch if data is stale (older than 5 minutes) or doesn't exist
    const lastUpdateTime = lastUpdated ? new Date(lastUpdated).getTime() : 0;
    const currentTime = new Date().getTime();
    const isDataStale = currentTime - lastUpdateTime > 5 * 60 * 1000;

    if (!cachedData || isDataStale) {
      fetchDashboardData();
    }

    // Auto-refresh every 5 minutes
    const interval = setInterval(fetchDashboardData, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardData = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else if (!cachedData) {
        setLoading(true);
      }

      const token = localStorage.getItem("token");
      if (!token) {
        setError("Authentication token not found");
        return;
      }

      const response = await fetch(
        `${API_BASE_URL}/api/educator/dashboard`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.success) {
        setDashboardData(result.data);
        setError(null);

        // Cache the data in localStorage
        localStorage.setItem("dashboardData", JSON.stringify(result.data));
        const now = new Date().toISOString();
        localStorage.setItem("dashboardLastUpdated", now);
        setLastUpdated(now);
      } else {
        setError(result.error || "Failed to fetch dashboard data");
      }
    } catch (err) {
      setError("Error fetching dashboard data: " + err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount || 0);

  const calculateGrowthRate = () => {
    // Mock growth calculation - you can replace with actual logic
    return Math.floor(Math.random() * 20) + 5; // Random 5-25% growth
  };

  const getRecentStudents = () => {
    return dashboardData.enrolledStudentsData.slice(0, 5);
  };

  if (loading && !refreshing) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-red-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-red-800 mb-2">
          Error Loading Dashboard
        </h3>
        <p className="text-red-600 mb-4">{error}</p>
        <button
          onClick={() => fetchDashboardData()}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with Refresh and Last Updated */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            Dashboard Overview
          </h2>
          <p className="text-gray-600 mt-1">
            Welcome back! Here's what's happening with your courses.
            {lastUpdated && (
              <span className="text-xs text-gray-400 block mt-1">
                Last updated: {new Date(lastUpdated).toLocaleString()}
              </span>
            )}
          </p>
        </div>
        <button
          onClick={() => fetchDashboardData(true)}
          disabled={refreshing}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <svg
            className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
          <span>{refreshing ? "Refreshing..." : "Refresh"}</span>
        </button>
      </div>

      {/* Rest of your dashboard UI remains the same */}
      {/* Main Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Earnings */}
        <div className="bg-gradient-to-r from-green-400 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">
                Total Earnings
              </p>
              <p className="text-3xl font-bold">
                {formatCurrency(dashboardData.totalEarnings)}
              </p>
              <p className="text-green-100 text-sm mt-2">
                +{calculateGrowthRate()}% from last month
              </p>
            </div>
          </div>
        </div>

        {/* Total Students */}
        <div className="bg-gradient-to-r from-blue-400 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">
                Total Students
              </p>
              <p className="text-3xl font-bold">
                {dashboardData.totalStudents}
              </p>
              <p className="text-blue-100 text-sm mt-2">Across all courses</p>
            </div>
          </div>
        </div>

        {/* Total Courses */}
        <div className="bg-gradient-to-r from-purple-400 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium">
                Active Courses
              </p>
              <p className="text-3xl font-bold">{dashboardData.totalCourses}</p>
              <p className="text-purple-100 text-sm mt-2">Published & active</p>
            </div>
          </div>
        </div>

        {/* Average Revenue per Student */}
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-100 text-sm font-medium">
                Avg. Revenue/Student
              </p>
              <p className="text-3xl font-bold">
                {formatCurrency(
                  dashboardData.totalStudents > 0
                    ? dashboardData.totalEarnings / dashboardData.totalStudents
                    : 0
                )}
              </p>
              <p className="text-yellow-100 text-sm mt-2">
                Per enrolled student
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity & Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Students */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">
              Recent Enrollments
            </h3>
            <p className="text-gray-600 text-sm">
              Latest students who joined your courses
            </p>
          </div>
          <div className="p-6">
            {getRecentStudents().length > 0 ? (
              <div className="space-y-4">
                {getRecentStudents().map((enrollment, index) => {
                  const studentName =
                    enrollment.student?.name === ""
                      ? "Anonymous User"
                      : enrollment.student?.name || "Unknown User";

                  return (
                    <div
                      key={index}
                      className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg"
                    >
                      {enrollment.student?.imageUrl ? (
                        <img
                          src={enrollment.student.imageUrl}
                          alt={studentName}
                          className="w-10 h-10 rounded-full object-cover"
                          onError={(e) => {
                            e.target.style.display = "none";
                          }}
                        />
                      ) : (
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-blue-600">
                            {studentName.charAt(0).toUpperCase()}
                          </span>
                        </div>
                      )}
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">
                          {studentName}
                        </p>
                        <p className="text-sm text-gray-500">
                          Enrolled in: {enrollment.courseTitle}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          New
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <p className="text-gray-500">No recent enrollments</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Performance Indicators */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Course Performance
          </h3>
          <p className="text-gray-600 text-sm">
            Overview of your course statistics
          </p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg
                  className="w-8 h-8 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  />
                </svg>
              </div>
              <h4 className="text-2xl font-bold text-gray-900">
                {dashboardData.totalStudents > 0
                  ? (
                      dashboardData.totalStudents / dashboardData.totalCourses
                    ).toFixed(1)
                  : "0"}
              </h4>
              <p className="text-gray-600">Avg Students per Course</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg
                  className="w-8 h-8 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h4 className="text-2xl font-bold text-gray-900">
                {formatCurrency(
                  dashboardData.totalCourses > 0
                    ? dashboardData.totalEarnings / dashboardData.totalCourses
                    : 0
                )}
              </h4>
              <p className="text-gray-600">Avg Earnings per Course</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg
                  className="w-8 h-8 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h4 className="text-2xl font-bold text-gray-900">100%</h4>
              <p className="text-gray-600">Course Completion Rate</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
