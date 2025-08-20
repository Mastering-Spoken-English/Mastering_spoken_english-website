import React from "react";

const CourseCard = ({
  courseThumbnail,
  courseTitle,
  courseDescription,
  coursePrice,
  courseRatings,
  discount,
}) => {
  // Calculate discounted price if discount exists
  const discountedPrice = discount
    ? (coursePrice * (1 - discount / 100)).toFixed(2)
    : coursePrice;

  // Calculate average rating
  const averageRating = courseRatings?.length
    ? (
        courseRatings.reduce((sum, rating) => sum + rating, 0) /
        courseRatings.length
      ).toFixed(1)
    : "N/A";

  return (
    <div className="p-4 bg-white/90 backdrop-blur-sm shadow-lg rounded-2xl w-80 h-96 hover:shadow-xl transition-all duration-300 border border-gray-100">
      {/* Thumbnail Container */}
      <div className="rounded-xl overflow-hidden h-48 mb-3">
        <img
          src={courseThumbnail}
          alt={courseTitle}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Course Title */}
      <h2 className="text-lg font-bold text-gray-800 text-center mb-2 line-clamp-1">
        {courseTitle}
      </h2>

      {/* Course Description */}
      <p className="text-sm text-gray-600 mb-3 line-clamp-2 leading-relaxed">
        {courseDescription}
      </p>

      {/* Rating and Price Container */}
      <div className="flex justify-between items-center mt-auto">
        {/* Rating */}
        <div className="flex items-center gap-1">
          <span className="text-sm text-gray-600">⭐</span>
          <span className="text-sm font-semibold text-gray-700">
            {averageRating}
          </span>
        </div>

        {/* Price */}
        <div className="text-right">
          {discount ? (
            <div className="flex flex-col items-end">
              <span className="text-xs text-gray-500 line-through">
                ${coursePrice}
              </span>
              <span className="text-lg font-bold text-green-600">
                ${discountedPrice}
              </span>
            </div>
          ) : (
            <span className="text-lg font-bold text-gray-800">
              ${coursePrice}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

// Export the CourseCard as the default component
// Remove the New component that was fetching data - that should be in the parent
export default CourseCard;
