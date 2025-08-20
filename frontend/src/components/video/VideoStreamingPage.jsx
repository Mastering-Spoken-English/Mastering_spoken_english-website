import {
  ArrowLeft,
  Book,
  CheckCircle,
  ChevronDown,
  ChevronRight,
  Clock,
  Play,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const VideoStreamingPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const courseData = location.state?.courseData || location.state || {};

  // Check if course data exists
  if (!courseData || !courseData.courseContent) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Course Not Found</h2>
          <p className="text-gray-400 mb-4">Unable to load course data.</p>
          <button
            onClick={() => navigate(-1)}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // Convert YouTube watch URL to embed URL
  const convertToEmbedUrl = (url) => {
    if (!url) return "";

    // If already an embed URL, return as is
    if (url.includes("embed")) return url;

    // Convert watch URL to embed URL
    const videoId = url.split("v=")[1]?.split("&")[0];
    return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
  };

  const [currentLecture, setCurrentLecture] = useState(null);
  const [expandedChapters, setExpandedChapters] = useState({});
  const [completedLectures, setCompletedLectures] = useState(new Set());

  // Initialize with first lecture
  useEffect(() => {
    if (courseData.courseContent.length > 0) {
      const firstChapter = courseData.courseContent[0];
      if (firstChapter.chapterContent.length > 0) {
        setCurrentLecture({
          chapterId: firstChapter.chapterId,
          lecture: firstChapter.chapterContent[0],
        });
        setExpandedChapters({ [firstChapter.chapterId]: true });
      }
    }
  }, [courseData]);

  const toggleChapter = (chapterId) => {
    setExpandedChapters((prev) => ({
      ...prev,
      [chapterId]: !prev[chapterId],
    }));
  };

  const selectLecture = (chapterId, lecture) => {
    setCurrentLecture({ chapterId, lecture });
  };

  const markLectureComplete = () => {
    if (currentLecture) {
      setCompletedLectures(
        (prev) => new Set([...prev, currentLecture.lecture.lectureId])
      );
    }
  };

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  const getTotalDuration = () => {
    let total = 0;
    courseData.courseContent.forEach((chapter) => {
      chapter.chapterContent.forEach((lecture) => {
        total += lecture.lectureDuration;
      });
    });
    return formatDuration(total);
  };

  const getCompletionPercentage = () => {
    const totalLectures = courseData.courseContent.reduce(
      (acc, chapter) => acc + chapter.chapterContent.length,
      0
    );
    return Math.round((completedLectures.size / totalLectures) * 100);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gray-800 p-4 border-b border-gray-700">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-blue-400">
              {courseData.courseTitle}
            </h1>
            <div className="flex items-center gap-4 mt-2 text-sm text-gray-400">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {getTotalDuration()} total
              </span>
              {/* <span>{getCompletionPercentage()}% complete</span> */}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex">
        {/* Video Player Section */}
        <div className="flex-1 p-6">
          {currentLecture ? (
            <div className="space-y-4">
              {/* Video Player */}
              <div
                className="relative bg-black rounded-lg overflow-hidden"
                style={{ paddingBottom: "56.25%" }}
              >
                <iframe
                  src={convertToEmbedUrl(currentLecture.lecture.lectureUrl)}
                  title={currentLecture.lecture.lectureTitle}
                  className="absolute inset-0 w-full h-full"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Video Info */}
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-2">
                      {currentLecture.lecture.lectureTitle}
                    </h2>
                    <div className="flex items-center gap-4 text-sm text-gray-400">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {formatDuration(currentLecture.lecture.lectureDuration)}
                      </span>
                      {completedLectures.has(
                        currentLecture.lecture.lectureId
                      ) && (
                        <span className="flex items-center gap-1 text-green-400">
                          <CheckCircle className="w-4 h-4" />
                          Completed
                        </span>
                      )}
                    </div>
                  </div>

                  {/* {!completedLectures.has(currentLecture.lecture.lectureId) && (
                    <button
                      onClick={markLectureComplete}
                      className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    >
                      Mark Complete
                    </button>
                  )} */}
                </div>

                {/* Course Description */}
                <div className="bg-gray-800 rounded-lg p-4">
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <Book className="w-4 h-4" />
                    About This Course
                  </h3>
                  <p className="text-gray-300">
                    {courseData.courseDescription}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-96 bg-gray-800 rounded-lg">
              <div className="text-center">
                <Play className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">
                  Select a lecture to start watching
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar - Course Content */}
        <div className="w-96 bg-gray-800 border-l border-gray-700 p-4 max-h-screen overflow-y-auto">
          <h3 className="text-lg font-bold mb-4 text-blue-400">
            Course Content
          </h3>

          <div className="space-y-2">
            {courseData.courseContent.map((chapter) => (
              <div
                key={chapter.chapterId}
                className="border border-gray-700 rounded-lg overflow-hidden"
              >
                {/* Chapter Header */}
                <button
                  onClick={() => toggleChapter(chapter.chapterId)}
                  className="w-full flex items-center justify-between p-3 bg-gray-700 hover:bg-gray-600 transition-colors text-left"
                >
                  <div>
                    <h4 className="font-medium text-white">
                      {chapter.chapterTitle}
                    </h4>
                    <p className="text-sm text-gray-400">
                      {chapter.chapterContent.length} lectures
                    </p>
                  </div>
                  {expandedChapters[chapter.chapterId] ? (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  )}
                </button>

                {/* Lectures List */}
                {expandedChapters[chapter.chapterId] && (
                  <div className="bg-gray-800">
                    {chapter.chapterContent.map((lecture) => (
                      <button
                        key={lecture.lectureId}
                        onClick={() =>
                          selectLecture(chapter.chapterId, lecture)
                        }
                        className={`w-full flex items-center gap-3 p-3 text-left hover:bg-gray-700 transition-colors border-t border-gray-700 ${
                          currentLecture?.lecture.lectureId ===
                          lecture.lectureId
                            ? "bg-blue-900 border-l-4 border-l-blue-500"
                            : ""
                        }`}
                      >
                        <div className="flex-shrink-0">
                          {completedLectures.has(lecture.lectureId) ? (
                            <CheckCircle className="w-5 h-5 text-green-400" />
                          ) : (
                            <Play className="w-4 h-4 text-gray-400" />
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-white truncate">
                            {lecture.lectureTitle}
                          </p>
                          <div className="flex items-center gap-2 text-xs text-gray-400">
                            <Clock className="w-3 h-3" />
                            {formatDuration(lecture.lectureDuration)}
                            {lecture.isPreviewFree && (
                              <span className="bg-green-600 px-2 py-0.5 rounded text-xs">
                                Free
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Progress Summary */}
          {/* <div className="mt-6 p-4 bg-gray-700 rounded-lg">
            <h4 className="font-medium mb-2">Your Progress</h4>
            <div className="w-full bg-gray-600 rounded-full h-2 mb-2">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${getCompletionPercentage()}%` }}
              />
            </div>
            <p className="text-sm text-gray-400">
              {completedLectures.size} of{" "}
              {courseData.courseContent.reduce(
                (acc, chapter) => acc + chapter.chapterContent.length,
                0
              )}{" "}
              lectures completed
            </p>
          </div> */}
        </div>
      </div>
    </div>
  );
};

export default VideoStreamingPage;
