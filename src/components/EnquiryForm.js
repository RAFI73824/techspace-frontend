import React, { useState } from "react";
import "./EnquiryForm.css";
import countries from "../data/Countries"; // make sure file name matches

function EnquiryForm() {
  const [open, setOpen] = useState(false);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false); // ✅ FIX

  const [formData, setFormData] = useState({
    name: "",
    countryCode: "+31",
    phone: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // ✅ INPUT HANDLER
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // ✅ VALIDATION
  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name required";

    if (!formData.phone || formData.phone.length < 6)
      newErrors.phone = "Valid phone required";

    if (!emailRegex.test(formData.email))
      newErrors.email = "Invalid email";

    if (!formData.message.trim())
      newErrors.message = "Message required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ✅ SUBMIT FUNCTION
  const handleSubmit = async () => {
    if (loading) return;

    if (!validate()) return;

    setLoading(true);

    const scriptURL = "https://script.google.com/macros/s/AKfycbwSIucNhv0_qcWH2mnVDCyXyKm4X-U9vg0kQrQCR1dHqhfHE476oFbOvFahEnXpnerE/exec" // 🔥 IMPORTANT

    const finalData = {
      name: formData.name,
      phone: formData.countryCode + " " + formData.phone,
      email: formData.email,
      message: formData.message,
    };

    try {
      await fetch(scriptURL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(finalData),
      });

      setSuccess(true);
      setOpen(false);

      setFormData({
        name: "",
        countryCode: "+31",
        phone: "",
        email: "",
        message: "",
      });

      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error(error);
      alert("Error submitting form");
    }

    setLoading(false);
  };

  return (
    <>
      {/* BUTTON */}
      <div className="enquiry-btn" onClick={() => setOpen(true)}>
        Enquiry
      </div>

      {/* FORM */}
      {open && (
        <div className="enquiry-overlay">
          <div className="enquiry-box">
            <button className="close-btn" onClick={() => setOpen(false)}>
              ✕
            </button>

            <h2>Enquiry Form</h2>

            {/* NAME */}
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <span className="error">{errors.name}</span>}

            {/* PHONE */}
            <div className="phone-group">
              <select
                name="countryCode"
                className="country-code"
                value={formData.countryCode}
                onChange={handleChange}
              >
                {countries.map((c, i) => (
                  <option key={i} value={c.code}>
                    {c.name} ({c.code})
                  </option>
                ))}
              </select>

              <input
                type="tel"
                name="phone"
                placeholder="Phone number"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
            {errors.phone && <span className="error">{errors.phone}</span>}

            {/* EMAIL */}
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <span className="error">{errors.email}</span>}

            {/* MESSAGE */}
            <textarea
              name="message"
              placeholder="Message"
              value={formData.message}
              onChange={handleChange}
            ></textarea>
            {errors.message && <span className="error">{errors.message}</span>}

            {/* SUBMIT */}
            <button
              className="submit-btn"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit"}
            </button>
          </div>
        </div>
      )}

      {/* SUCCESS POPUP */}
      {success && (
        <div className="success-popup">
          <div className="success-box">
            🎉 Enquiry Submitted Successfully!
          </div>
        </div>
      )}
    </>
  );
}

export default EnquiryForm;