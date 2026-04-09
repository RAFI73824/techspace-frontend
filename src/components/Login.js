import React, { useState, useContext } from "react";
import "./LoginModal.css";
import { AuthContext } from "./AuthContext";
import { jwtDecode } from "jwt-decode";
import GoogleLoginButton from "./GoogleLoginButton";

function LoginModal({ isOpen, onClose }) {
  const { login } = useContext(AuthContext);

  const [mode, setMode] = useState("google");
  const [otpSent, setOtpSent] = useState(false);
  const [formData, setFormData] = useState({ countryCode: "+91", phone: "" });
  const [otp, setOtp] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSuccess = (userData) => {
    login(userData);
    setSuccess(true);
    setError("");
    setTimeout(() => {
      onClose();
      resetModal();
    }, 1500);
  };

  const resetModal = () => {
    setSuccess(false);
    setOtpSent(false);
    setMode("google");
    setError("");
    setLoading(false);
  };

  const handleGoogleSuccess = async (response) => {
    try {
      setLoading(true);
      setError("");
      const googleUser = jwtDecode(response.credential);

      const res = await fetch("http://localhost:8081/api/auth/google-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          credential: response.credential,
          email: googleUser.email,
          name: googleUser.name
        })
      });

      if (!res.ok) throw new Error();
      const data = await res.json();
      localStorage.setItem("token", data.token);
      handleSuccess(data.user);
    } catch (err) {
      setError("Google login failed. Check backend CORS.");
    } finally {
      setLoading(false);
    }
  };

  const handleEmailLogin = async () => {
    if (!email || !password) return setError("Enter email and password");
    try {
      setLoading(true);
      setError("");
      // ✅ FIXED: Endpoint changed from google-login to email-login
      const res = await fetch("http://localhost:8081/api/auth/email-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      if (!res.ok) throw new Error();
      const data = await res.json();
      localStorage.setItem("token", data.token);
      handleSuccess(data.user);
    } catch (err) {
      setError("Invalid credentials or server error");
    } finally {
      setLoading(false);
    }
  };

  // ... (Include your existing Phone OTP logic and JSX here)
  return (
    <div className="modal-overlay">
       {/* UI code remains the same as your previous snippet */}
    </div>
  );
}

export default LoginModal;