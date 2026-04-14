import React, { useState, useContext } from "react";
import "./LoginModal.css";
import { AuthContext } from "./AuthContext";
import { GoogleLogin } from "@react-oauth/google";

function LoginModal({ isOpen, onClose }) {
  const { login } = useContext(AuthContext);

  const API_BASE = "https://techspace-backend-1.onrender.com/api/auth";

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

  const finalizeLogin = (data) => {
    login(data.user);
    localStorage.setItem("token", data.token);
    onClose();
  };

  const handleGoogleSuccess = async (cred) => {
    try {
      const token = cred.credential;

      const res = await fetch(`${API_BASE}/google`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ token })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error("Google login failed");
      }

      finalizeLogin(data);
    } catch (err) {
      console.error(err);
      setIsError(true);
      setMessage("Google login failed");
    }
  };

  const handleEmailLogin = async () => {
    try {
      const res = await fetch(`${API_BASE}/email-login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error("Invalid email or password");
      }

      finalizeLogin(data);
    } catch (err) {
      setIsError(true);
      setMessage(err.message);
    }
  };

  const handleRegister = async () => {
    try {
      const res = await fetch(`${API_BASE}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          name: email.split("@")[0],
          phone: "TEMP" + Date.now()
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error("Registration failed");
      }

      finalizeLogin(data);
    } catch (err) {
      setIsError(true);
      setMessage(err.message);
    }
  };

  const handleResetPassword = async () => {
    try {
      const res = await fetch(`${API_BASE}/forgot-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });

      if (!res.ok) {
        throw new Error("Reset failed");
      }

      setMessage("Reset link sent to your email");
      setShowReset(false);
    } catch (err) {
      setIsError(true);
      setMessage(err.message);
    }
  };

  const sendOtp = async () => {
    try {
      await fetch(`${API_BASE}/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: countryCode + phone })
      });

      setOtpSent(true);
      setMessage("OTP sent successfully");
    } catch {
      setIsError(true);
      setMessage("OTP failed");
    }
  };

  const verifyOtp = async () => {
    try {
      const res = await fetch(`${API_BASE}/phone-login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: countryCode + phone, otp })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error("Invalid OTP");
      }

      finalizeLogin(data);
    } catch {
      setIsError(true);
      setMessage("Invalid OTP");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>×</button>

        <h2>
          {showRegister ? "Register" : showReset ? "Reset Password" : "Login"}
        </h2>

        {message && (
          <p style={{ color: isError ? "red" : "green" }}>{message}</p>
        )}

        {!showRegister && !showReset && (
          <>
            <div className="tabs">
              <button onClick={() => setActiveTab("google")}>Google</button>
              <button onClick={() => setActiveTab("phone")}>Phone</button>
              <button onClick={() => setActiveTab("email")}>Email</button>
            </div>

            {activeTab === "google" && (
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => setMessage("Google login failed")}
              />
            )}

            {activeTab === "phone" && (
              <>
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
              </>
            )}

            {activeTab === "email" && (
              <>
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
              </>
            )}
          </>
        )}

        {showRegister && (
          <>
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
            <button onClick={handleRegister}>Register</button>
          </>
        )}

        {showReset && (
          <>
            <input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button onClick={handleResetPassword}>Reset Password</button>
          </>
        )}
      </div>
    </div>
  );
}

export default LoginModal;
