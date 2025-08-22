// src/pages/admin/MyCourses.jsx
import React, { useEffect, useState } from "react";

const MyCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;


  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const token = localStorage.getItem("token"); // store your JWT in localStorage
        const res = await fetch(
          `${API_BASE_URL}/api/educator/get-courses`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
              Accept: "application/json",
            },
          }
        );

        const data = await res.json();
        if (data.success) {
          setCourses(data.courses);
        }
      } catch (err) {
        console.error("Error fetching courses:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full">
        <p className="text-gray-600 text-lg">Loading courses...</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">My Courses</h2>

      {courses.length === 0 ? (
        <p className="text-gray-500">No courses found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div
              key={course._id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow overflow-hidden border"
            >
              <img
                src={course.courseThumbnail}
                alt={course.courseTitle}
                className="w-full h-40 object-cover"
              />
              <div className="p-4 space-y-2">
                <h3 className="text-lg font-semibold text-gray-800">
                  {course.courseTitle}
                </h3>
                <p className="text-sm text-gray-600 line-clamp-2">
                  {course.courseDescription}
                </p>
                <p className="text-blue-600 font-bold">
                  ₹{course.coursePrice}{" "}
                  {course.discount > 0 && (
                    <span className="text-sm text-gray-500">
                      ({course.discount}% off)
                    </span>
                  )}
                </p>
                <p className="text-sm text-gray-500">
                  Students: {course.enrolledStudents.length}
                </p>
                <p className="text-xs text-gray-400">
                  Updated: {new Date(course.updatedAt).toLocaleDateString()}
                </p>
                {course.isPublished ? (
                  <span className="inline-block bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full">
                    Published
                  </span>
                ) : (
                  <span className="inline-block bg-yellow-100 text-yellow-700 text-xs px-3 py-1 rounded-full">
                    Draft
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyCourses;
