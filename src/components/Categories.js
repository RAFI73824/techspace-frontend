import React from "react";
import { useNavigate } from "react-router-dom";

import {
  FaBook,FaLightbulb,
  FaUserGraduate,
  FaLaptopCode,
  FaRobot,
  FaCogs,
  FaUniversity,
  FaFlask,
  FaBriefcase
} from "react-icons/fa";

import "./Categories.css";

const categories = [
  {
    title: "School Academics",
    route: "/courses?category=school",
    icon: <FaBook />,
    subjects: ["Maths", "Science", "English", "Telugu", "Hindi"]
  },
  {
    title: "Intermediate & Polytechnic",
    route: "/courses?category=intermediate",
    icon: <FaUserGraduate />,
    subjects: ["Maths", "Physics", "Chemistry", "Biology"]
  },
  {
    title: "Computer Science Engineering",
    route: "/courses?category=cse",
    icon: <FaLaptopCode />,
    subjects: ["Python", "Java", "Web", "OS"]
  },
  {
    title: "Artificial Intelligence",
    route: "/courses?category=ai",
    icon: <FaRobot />,
    subjects: ["R", "Python", "Computer vision", "ANLM"]
  },
  {
    title: "Mechanical Engineering",
    route: "/courses?category=mech",
    icon: <FaCogs />,
    subjects: ["Mechanics", "Thermo", "SOM", "TOM"]
  },
  {
    title: "Competitive Exams",
    route: "/courses?category=exams",
    icon: <FaUniversity />,
    subjects: ["SSC", "Railway", "APPSC"]
  },
  {
    title: "IIT JEE / NEET",
    route: "/courses?category=jee",
    icon: <FaFlask />,
    subjects: ["Physics", "Chemistry", "Biology"]
  },
  {
    title: "Job Ready Skills",
    route: "/courses?category=job",
    icon: <FaBriefcase />,
    subjects: ["Java", "Spring", "React", "FastAPI"]
  },
  {
    title: "Student Guidance",
    route: "/courses?category=guidance",
    icon: <FaLightbulb />,
    subjects: ["Scholarships", "Roadmaps", "How to Use", "Career Tips"]
  }
];

function Categories() {
  const navigate = useNavigate();

  return (
    <div id="categories" className="categories-section">
      <h2>Explore Learning Paths</h2>

      <div className="categories-grid">
        {categories.map((cat, index) => (
          <div
            className="category-card"
            key={index}
            onClick={() => navigate(cat.route)}
          >
            {/* ✅ ICON ADDED */}
            <div className="card-icon">{cat.icon}</div>

            <h3>{cat.title}</h3>

            <div className="subjects">
              {cat.subjects.map((sub, i) => (
                <span
                  key={i}
                  className="subject-tag"
                  onClick={(e) => {
                    e.stopPropagation(); // prevent parent click
                    navigate(cat.route);
                  }}
                >
                  {sub}
                </span>
              ))}
            </div>

            <button
              className="explore-btn"
              onClick={(e) => {
                e.stopPropagation(); // prevent parent click
                navigate(cat.route);
              }}
            >
              Explore
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;