import React, { useEffect, useState } from "react";
import "./CourseDashboard.css";

function CourseDashboard({ courseId }) {
  const [progress, setProgress] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id;

  useEffect(() => {
    if (!userId) return;

    fetch(`http://localhost:8081/api/progress/course/${courseId}/user/${userId}`)
      .then(res => {
        if (!res.ok) throw new Error("API failed");
        return res.json();
      })
      .then(data => {
        console.log("Dashboard Data:", data); // 🔥 DEBUG
        setProgress(data);
      })
      .catch(err => {
        console.error("Dashboard error:", err);
      });

  }, [courseId, userId]);

  // 🔥 IMPORTANT FIX
  if (!progress) {
    return <div style={{ padding: "10px" }}>Loading progress...</div>;
  }

  return (
    <div className="course-dashboard">
      <h3>Learning Progress</h3>

      <div className="progress-box">
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress.percentage}%` }}
          />
        </div>

        <div className="progress-info">
          <span>{progress.percentage}% Completed</span>
          <span>
            {progress.completedVideos} / {progress.totalVideos} videos
          </span>
        </div>
      </div>
    </div>
  );
}

export default CourseDashboard;