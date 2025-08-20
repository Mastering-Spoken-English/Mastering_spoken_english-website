import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../home/Navbar";
import CourseCard from "../video/new"; // Import the CourseCard component

const StudentDashboard = () => {
  const [user, setUser] = useState(null);
  const [allCourses, setAllCourses] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [showEnrolled, setShowEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  // Fetch user data
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");

        const userDet = await fetch(
          "https://spoken-english-lms-backend.vercel.app/api/user/data",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );
        if (!userDet.ok) {
          throw new Error("Failed to fetch user data");
        }
        const result = await userDet.json();
        setUser(result);
      } catch (err) {
        console.log("Error fetching user:", err);
        setError("Failed to fetch user data");
      }
    };
    fetchUser();
  }, []);

  // Fetch all courses
  useEffect(() => {
    const fetchAllCourses = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "https://spoken-english-lms-backend.vercel.app/api/course/all",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch courses");
        }

        const result = await response.json();
        setAllCourses(result.courses || []);
        setLoading(false);
      } catch (err) {
        console.log("Error fetching all courses:", err);
        setError("Failed to fetch courses");
        setLoading(false);
      }
    };

    fetchAllCourses();
  }, []);

  // For now, simulate enrolled courses as empty array
  // You can implement actual enrolled courses fetching later
  useEffect(() => {
    const fetchEnrolledCourses = async () => {
      try {
        let token = localStorage.getItem("token");

        const response = await fetch(
          "https://spoken-english-lms-backend.vercel.app/api/user/enrolled-courses",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );
        if (!response.ok) {
          throw new Error("Failed to fetch enrolled courses");
        }
        const result = await response.json();
        console.log(result);
        setEnrolledCourses(result.enrolledCourses || []);
        setLoading(false);
      } catch (err) {
        console.log(err);
      }
    };
    fetchEnrolledCourses();
  }, []);

  // Handle course click navigation
  const handleCourseClick = (course) => {
    if(!showEnrolled){
    navigate("/Payments", { state: course }); 
    }else{
      navigate("/course-player", { state: { courseData: course } });

    }
  };

  if (loading) {
    return (
      <div className="">
        <Navbar />
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="">
        <Navbar />
        <div className="text-center text-red-500 p-4 mt-10">Error: {error}</div>
      </div>
    );
  }

  const coursesToShow = showEnrolled ? enrolledCourses : allCourses;

  return (
    <div className="">
      <Navbar />
      <h1 className="pt-4 pl-4 text-3xl font-bold text-blue-700">
        👋 Hello, <span className="text-gray-800">{user?.user?.name}</span>
      </h1>

      <button
        className="w-[90%] bg-blue-600 text-white font-bold text-2xl py-4 mt-4 mx-[5%] rounded-2xl active:scale-95 transition-transform hover:bg-blue-700"
        onClick={() => setShowEnrolled(!showEnrolled)}
      >
        {showEnrolled ? "Show All Courses" : "Show Enrolled Courses"}
      </button>

      <div className="flex flex-wrap p-10 gap-4 justify-center">
        {coursesToShow.length === 0 ? (
          <div className="text-center text-gray-500 w-full py-8">
            {showEnrolled
              ? "No enrolled courses found"
              : "No courses available"}
          </div>
        ) : (
          coursesToShow.map((course) => (
            <div
              key={course._id}
              className="cursor-pointer transform hover:scale-105 transition-transform duration-200"
              onClick={() => handleCourseClick(course)}
            >
              <CourseCard
                courseThumbnail={course.courseThumbnail}
                courseTitle={course.courseTitle}
                courseDescription={course.courseDescription}
                coursePrice={course.coursePrice}
                courseRatings={course.courseRatings}
                discount={course.discount}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
