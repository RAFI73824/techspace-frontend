import React, { useState, useContext } from "react";
import "./LoginModal.css";
import { AuthContext } from "./AuthContext";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

const API = "http://localhost:8081/api/auth";

function LoginModal({ isOpen, onClose }) {
  const { login } = useContext(AuthContext);

  const [activeTab, setActiveTab] = useState("google");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [phone, setPhone] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  const [showRegister, setShowRegister] = useState(false);
  const [showReset, setShowReset] = useState(false);

  if (!isOpen) return null;

  // ================= GOOGLE LOGIN =================
  const handleGoogleSuccess = async (cred) => {
    try {
      const user = jwtDecode(cred.credential);

      const res = await fetch(`${API}/google`, {   // ✅ FIXED
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: user.email,
          name: user.name,
        }),
      });

      if (!res.ok) throw new Error();

      const data = await res.json();

      login(data.user);
      localStorage.setItem("token", data.token);

      setMessage("Google login successful");
      onClose();

    } catch (err) {
      setIsError(true);
      setMessage("Google login failed");
    }
  };

  // ================= EMAIL LOGIN =================
  const handleEmailLogin = async () => {
    try {
      const res = await fetch(`${API}/email-login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setIsError(true);
        setMessage("User not found or wrong password");
        return;
      }

      login(data.user);
      localStorage.setItem("token", data.token);

      setMessage("Login successful");
      onClose();

    } catch {
      setIsError(true);
      setMessage("Login failed");
    }
  };

  // ================= REGISTER =================
  const handleRegister = async () => {
    try {
      const res = await fetch(`${API}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          name: email.split("@")[0],
          phone: "TEMP" + Date.now(),
        }),
      });

      const data = await res.json();

      login(data.user);
      localStorage.setItem("token", data.token);

      setMessage("Registered successfully");
      setShowRegister(false);

    } catch {
      setIsError(true);
      setMessage("Registration failed");
    }
  };

  // ================= RESET PASSWORD =================
  const handleResetPassword = async () => {
  try {
    const res = await fetch(`${API}/forgot-password`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    });

    const data = await res.text();

    if (!res.ok) {
      throw new Error(data);
    }

    setMessage("Reset link sent to your email");
    setIsError(false);
    setShowReset(false);

  } catch (err) {
    setIsError(true);
    setMessage(err.message || "Reset failed");
  }
};

  // ================= OTP =================
  const sendOtp = async () => {
    await fetch(`${API}/send-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        phone: countryCode + phone,
      }),
    });

    setOtpSent(true);
    setMessage("OTP sent");
  };

  const verifyOtp = async () => {
    const res = await fetch(`${API}/phone-login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        phone: countryCode + phone,
        otp,
      }),
    });

    const data = await res.json();

    login(data.user);
    localStorage.setItem("token", data.token);

    setMessage("Login successful");
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">

        <button className="close-btn" onClick={onClose}>×</button>

        <h2>Login</h2>

        {message && (
          <p style={{ color: isError ? "red" : "green" }}>
            {message}
          </p>
        )}

        {/* TABS */}
        <div className="tabs">
          <button onClick={() => setActiveTab("google")}>Google</button>
          <button onClick={() => setActiveTab("phone")}>Phone</button>
          <button onClick={() => setActiveTab("email")}>Email</button>
        </div>

        {/* GOOGLE */}
        {activeTab === "google" && (
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => setMessage("Google login failed")}
          />
        )}

        {/* PHONE */}
        {activeTab === "phone" && (
          <div>
            <select
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
            >
              <option value="+91">🇮🇳 +91</option>
              <option value="+1">🇺🇸 +1</option>
            </select>

            <input
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            {!otpSent ? (
              <button onClick={sendOtp}>Send OTP</button>
            ) : (
              <>
                <input
                  placeholder="OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />
                <button onClick={verifyOtp}>Verify</button>
              </>
            )}
          </div>
        )}

        {/* EMAIL */}
       {activeTab === "email" && !showReset && (
          <div>
            <input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick={handleEmailLogin}>Login</button>

            <p onClick={() => setShowRegister(true)}>New user? Sign Up</p>
            <p onClick={() => setShowReset(true)}>Forgot Password?</p>
          </div>
        )}

       {showRegister && (
  <div className="login-section">
    <h4>Create Account</h4>

    <input
      placeholder="Email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
    />

    <input
      type="password"
      placeholder="Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
    />

    <button onClick={handleRegister}>
      Create Account
    </button>

    <p onClick={() => setShowRegister(false)}>Back to Login</p>
  </div>
)}

        {showReset && (
  <div className="login-section">
    <h4>Reset Password</h4>

    <input
      placeholder="Enter your email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
    />

    <button onClick={handleResetPassword}>
      Send Reset Link
    </button>

    <p onClick={() => setShowReset(false)}>Back to Login</p>
  </div>
)}

      </div>
    </div>
  );
}

export default LoginModal;