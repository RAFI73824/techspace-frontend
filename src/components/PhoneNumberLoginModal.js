import React, { useState } from "react";
import "./PhoneNumberLoginModal.css";  // Add necessary styles

function PhoneNumberLoginModal({ isOpen, onClose, onSuccess }) {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);

  const sendOtp = () => {
    // Call API to send OTP (mocked)
    console.log("Sending OTP to", phone);
    setIsOtpSent(true);
  };

  const verifyOtp = () => {
    // Call API to verify OTP (mocked)
    console.log("Verifying OTP:", otp);
    onSuccess({ phone });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>×</button>
        <h2>Phone Number Login</h2>
        
        {!isOtpSent ? (
          <div>
            <input
              type="text"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <button onClick={sendOtp}>Send OTP</button>
          </div>
        ) : (
          <div>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            <button onClick={verifyOtp}>Verify OTP</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default PhoneNumberLoginModal;