import React from "react";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";

import ResetPassword from "./pages/ResetPassword";




import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import EnquiryForm from "./components/EnquiryForm";
import WhatsAppButton from "./components/WhatsAppButton";

import Courses from "./components/Courses";
import CoursePlayer from "./components/CoursePlayer";

import HeroSlider from "./components/HeroSlider";
import Categories from "./components/Categories";

import MyLearning from "./components/MyLearning";
import MyCourses from "./components/MyCourses";
import Profile from "./components/Profile";

// 🔥 HOME PAGE
function Home() {
  return (
    <>
      <HeroSlider />
      <Categories />
    </>
  );
}

// 🔥 MAIN LAYOUT
function Layout() {
  const location = useLocation();

  const isCoursePage = location.pathname.startsWith("/course");

  return (
    <>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/course/:id" element={<CoursePlayer />} />

        <Route path="/about" element={<h1>About Page</h1>} />
        <Route path="/resources" element={<h1>Free Resources Page</h1>} />
        <Route path="/community" element={<h1>Community Page</h1>} />

        {/* 🚫 LOGIN PAGE REDIRECT */}
        <Route path="/login" element={<Navigate to="/" />} />

        {/* ✅ USER PAGES */}
        <Route path="/my-learning" element={<MyLearning />} />
        <Route path="/my-courses" element={<MyCourses />} />
        <Route path="/profile" element={<Profile />} />
         <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/signup" element={<h1>Signup Page</h1>} />
      </Routes>

      {!isCoursePage && <EnquiryForm />}
      <Footer />
      {!isCoursePage && <WhatsAppButton />}
    </>
  );
}

// 🔥 ROOT APP
function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;