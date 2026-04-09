import React from "react";
import { useNavigate } from "react-router-dom";
import "./Courses.css";

function CourseCard({ course }) {
  const navigate = useNavigate();

  const rating = (4 + (course.id % 10) * 0.1).toFixed(1);
  const students = 500 + (course.id * 137) % 2000;

  const handleWatch = (e) => {
    e.stopPropagation(); // Avoid triggering click event on card
  
    const isLoggedIn = localStorage.getItem("user");
  
    if (course.price > 0) {
      // If it's a paid course, navigate to login first
      navigate("/login");
      return;
    }
  
    let watchData = JSON.parse(localStorage.getItem("watchData")) || {};
  
    const count = watchData[course.id] || 0;
  
    // If user is not logged in and they have already watched 5 times
    // Only block paid courses
if (course.price > 0 && !isLoggedIn) {
  alert("Please login to access paid course");
  navigate("/login");
  return;
}
  
    // Increment watch count if user is not logged in
    if (!isLoggedIn) {
      watchData[course.id] = count + 1;
      localStorage.setItem("watchData", JSON.stringify(watchData));
    }
  
    // Navigate to the correct course page
    navigate(`/course/${course.id}`); // Correct course page
  };

  return (
    <div
      className="course-card"
      onClick={() => navigate(`/course/${course.id}`)}
    >
      {/* IMAGE */}
      <div className="course-image">
      <img
  src={
    course.image ||
    `https://picsum.photos/400/300?random=${course.id}`
  }
  alt="course"
/>
      </div>

      {/* BADGE */}
      <span
        className={`course-badge ${
          course.price === 0 ? "free" : "paid"
        }`}
      >
        {course.price === 0 ? "FREE" : "PAID"}
      </span>

      {/* TITLE */}
      <h3 className="course-title">{course.title}</h3>

      {/* DESC */}
      <p className="course-desc">{course.description}</p>

      {/* META */}
      <div className="course-meta">
        <span>⭐ {rating}</span>
        <span>👥 {students}</span>
      </div>

      {/* CATEGORY */}
      <p className="course-category">{course.category}</p>

      {/* PRICE */}
      <p className="course-price">
        {course.price === 0 ? "" : `₹${course.price}`}
      </p>

      {/* BUTTON */}
      <button className="watch-btn" onClick={handleWatch}>
        ▶ Watch
      </button>
    </div>
  );
}

export default CourseCard;