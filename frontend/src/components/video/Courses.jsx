export const courses = [
    {
      image: "https://img.youtube.com/vi/Ke90Tje7VS0/maxresdefault.jpg",
      title: "React for Beginners",
      description: "Learn the basics of React, from components to hooks.",
      rating: 4.8,
      price: 29.99,
    },
    {
      image: "https://img.youtube.com/vi/Z1RJmh_OqeA/maxresdefault.jpg",
      title: "JavaScript Masterclass",
      description: "Master modern JavaScript with real-world projects.",
      rating: 4.7,
      price: 39.99,
    },
    {
      image: "https://img.youtube.com/vi/UB1O30fR-EE/maxresdefault.jpg",
      title: "HTML & CSS Crash Course",
      description: "Build beautiful websites using HTML5 and CSS3.",
      rating: 4.5,
      price: 19.99,
    },
    {
      image: "https://img.youtube.com/vi/aircAruvnKk/maxresdefault.jpg",
      title: "Python for Data Science",
      description: "Learn Python with NumPy, Pandas, and Matplotlib.",
      rating: 4.9,
      price: 49.99,
    },
    {
      image: "https://img.youtube.com/vi/8JJ101D3knE/maxresdefault.jpg",
      title: "Git & GitHub Essentials",
      description: "Version control your projects like a pro.",
      rating: 4.6,
      price: 14.99,
    },
  ];
  export const enroledCour = [
      {
        _id: "688f521da77f6a7b1176be43",
        courseTitle: "Advanced React",
        courseDescription: "Deep dive into React hooks, context API, performance optimization, and advanced patterns for building scalable front-end applications.",
        coursePrice: 59.99,
        courseRatings: [
          { userId: "u1", rating: 5, review: "Very detailed and well explained!" },
          { userId: "u2", rating: 4, review: "Helped me understand custom hooks better." }
        ],
        discount: 10,
        isPublished: true,
        createdAt: "2025-08-03T12:12:13.356Z",
        updatedAt: "2025-08-13T13:14:06.087Z",
        educator: {
          _id: "user_30gjwuEuevfPtswVz2qPPFsNoZP",
          name: "SHREYAS KUMAR M",
          email: "mkshreyu11@gmail.com",
          image: "https://img.youtube.com/vi/8JJ101D3knE/maxresdefault.jpg",
          enrolledCourses: []
        },
        videos: [
          {
            title: "Introduction to Advanced React",
            url: "https://www.youtube.com/watch?v=dpw9EHDh2bM", // real React hooks video
            duration: "12:30"
          },
          {
            title: "React Context API Deep Dive",
            url: "https://www.youtube.com/watch?v=35lXWvCuM8o",
            duration: "15:45"
          },
          {
            title: "Performance Optimization in React",
            url: "https://www.youtube.com/watch?v=0yzoAbrjV6k",
            duration: "18:20"
          }
        ]
      },
      {
        _id: "ab23c521da77f6a7b1176be55",
        courseTitle: "Mastering JavaScript ES6+",
        courseDescription: "Learn modern JavaScript features including ES6+, async/await, modules, and advanced functional programming concepts.",
        coursePrice: 39.99,
        courseRatings: [
          { userId: "u3", rating: 5, review: "Covers everything from basics to advanced concepts!" }
        ],
        discount: 5,
        isPublished: true,
        createdAt: "2025-07-20T10:10:00.000Z",
        updatedAt: "2025-08-13T13:14:06.087Z",
        educator: {
          _id: "user_21abcUeuevfPtswVz2qPPFsNoZP",
          name: "John Doe",
          email: "john@example.com",
          imageUrl: "https://img.clerk.com/example-image2.jpg",
          enrolledCourses: []
        },
        videos: [
          {
            title: "ES6 Features Overview",
            url: "https://www.youtube.com/watch?v=NCwa_xi0Uuc",
            duration: "10:45"
          },
          {
            title: "Async/Await Made Simple",
            url: "https://www.youtube.com/watch?v=V_Kr9OSfDeU",
            duration: "14:12"
          },
          {
            title: "JavaScript Modules Explained",
            url: "https://www.youtube.com/watch?v=cRHQNNcYf6s",
            duration: "11:30"
          }
        ]
      }
    ];
    
  