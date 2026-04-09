import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function CategoryPage() {
  const { name } = useParams();
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8081/api/courses/active")
      .then((res) => res.json())
      .then((data) => {
        const filtered = data.filter(
          (c) => c.category?.toLowerCase() === name?.toLowerCase()
        );
        setCourses(filtered);
      });
  }, [name]);

  return (
    <div style={{ padding: "40px", background: "#f8f9fc" }}>
      {/* ✅ SAFE */}
      <h1 style={{ marginBottom: "30px" }}>
        {name ? name.toUpperCase() : "Courses"}
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "20px"
        }}
      >
        {courses.map((course) => (
          <div
            key={course.id}
            onClick={() => navigate(`/course/${course.id}`)}
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "15px",
              boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
              cursor: "pointer"
            }}
          >
            <h3>{course.title}</h3>
            <p>{course.description}</p>

            {course.price !== 0 && (
              <p style={{ color: "#2563eb", fontWeight: "bold" }}>
                ₹{course.price}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CategoryPage;