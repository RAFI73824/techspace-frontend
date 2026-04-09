import React, { useState } from "react";

function ResetPassword() {

  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);

  // ✅ GET TOKEN FROM URL
  const token = new URLSearchParams(window.location.search).get("token");

  const handleReset = async () => {
    try {
      if (!token) {
        setIsError(true);
        setMessage("Invalid or missing token");
        return;
      }

      const res = await fetch("http://localhost:8081/api/auth/reset-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token: token,
          newPassword: password,
        }),
      });

      const data = await res.text(); // your backend returns plain text

      if (!res.ok) {
        throw new Error(data);
      }

      setIsError(false);
      setMessage("Password reset successful ✅");

    } catch (err) {
      setIsError(true);
      setMessage(err.message || "Reset failed");
    }
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h2>Reset Password</h2>

      <input
        type="password"
        placeholder="Enter new password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ padding: "10px", width: "250px", marginRight: "10px" }}
      />

      <button onClick={handleReset}>
        Reset
      </button>

      <p style={{ color: isError ? "red" : "green", marginTop: "15px" }}>
        {message}
      </p>
    </div>
  );
}

export default ResetPassword;