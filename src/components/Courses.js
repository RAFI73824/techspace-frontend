import React, { useEffect, useState, useContext } from "react";
import { useSearchParams } from "react-router-dom";
import { AuthContext } from "./AuthContext";  // Get logged-in user info from context
import CourseCard from "./CourseCard";
import "./Courses.css";

function Courses() {
  const { user } = useContext(AuthContext);  // Get logged-in user info from context
  const [courses, setCourses] = useState([]);
  const [showAll, setShowAll] = useState({});
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState("");

  const selectedCategory = searchParams.get("category") || "all";

  // 🔥 FETCH COURSES FOR LOGGED-IN USER
  useEffect(() => {
    if (user) { // Ensure the user is logged in
      let url = "http://localhost:8081/api/courses/active"; // Default for active courses

      if (selectedCategory !== "all") {
        url = `http://localhost:8081/api/courses/active/category/${selectedCategory}`;
      }

      // Include Authorization header with JWT token for logged-in user
      fetch(url, {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${user.token}`, // Pass JWT token from the AuthContext
        },
      })
        .then((res) => res.json())
        .then((data) => setCourses(data))
        .catch((err) => console.error("Error fetching courses:", err));
    }
  }, [selectedCategory, user]); // Fetch courses when the user or category changes

  // 🔍 SEARCH FILTER
  const filteredCourses = courses.filter((c) => {
    if (!search.trim()) return true;

    const value = search.toLowerCase();
    return (
      c.title?.toLowerCase().includes(value) ||
      c.description?.toLowerCase().includes(value) ||
      c.category?.toLowerCase().includes(value)
    );
  });

  // 🔥 CATEGORY NORMALIZATION
  const normalizeCategory = (cat) => {
    if (!cat) return "Other";

    const value = cat.toLowerCase();

    if (value === "ai") return "AI";
    if (value.includes("java") || value.includes("program")) return "CSE";
    if (value.includes("school")) return "School";
    if (value.includes("job")) return "Job";
    if (value.includes("guide")) return "Guidance";

    return "Other";
  };

  // 🔥 GROUP BY CATEGORY
  const groupedCourses = {};
  filteredCourses.forEach((c) => {
    const cat = normalizeCategory(c.category);
    if (!groupedCourses[cat]) groupedCourses[cat] = [];
    groupedCourses[cat].push(c);
  });

  // 🔥 RENDER SECTION
  const renderSection = (category, data) => {
    if (
      selectedCategory !== "all" &&
      selectedCategory.toLowerCase() !== category.toLowerCase()
    )
      return null;

    return (
      <div key={category} className={`course-section ${category.toLowerCase()}`}>
        <h2 className="section-title">
          {category === "School" && "🎓 "}
          {category === "AI" && "🤖 "}
          {category === "CSE" && "💻 "}
          {category === "Job" && "💼 "}
          {category === "Guidance" && "🧭 "}
          {category} Courses
        </h2>

        <div className="course-grid">
          {(showAll[category] ? data : data.slice(0, 4)).map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        {data.length > 4 && (
          <div style={{ textAlign: "center", marginTop: "15px" }}>
            <button
              className="view-btn"
              onClick={() =>
                setShowAll((prev) => ({
                  ...prev,
                  [category]: !prev[category],
                }))
              }
            >
              {showAll[category] ? "View Less" : "View All"}
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="courses-page">
      <h1 className="courses-title">Explore Courses</h1>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search courses (Python, AI...)"
        className="search-bar"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 🔥 FIXED DROPDOWN */}
      <select
        className="category-dropdown"
        value={selectedCategory}
        onChange={(e) => setSearchParams({ category: e.target.value })}
      >
        <option value="all">All</option>
        <option value="School">School</option>
        <option value="CSE">CSE</option>
        <option value="AI">AI</option>
        <option value="Job">Job</option>
        <option value="Guidance">Guidance</option>
      </select>

      {/* COURSES */}
      {Object.keys(groupedCourses).map((cat) =>
        renderSection(cat, groupedCourses[cat])
      )}
    </div>
  );
}

export default Courses;