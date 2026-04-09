import React, { useEffect, useState } from "react";

function Courses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8081/api/courses/active")
      .then((res) => res.json())
      .then((data) => {
        console.log("DATA:", data);
        setCourses(data);
      });
  }, []);

  return (
    <div style={{ padding: "100px", background: "white" }}>
      <h1>Courses Page</h1>

      {courses.map((course) => (
        <div key={course.id}>
          <h2>{course.title}</h2>
        </div>
      ))}
    </div>
  );
}

export default Courses;