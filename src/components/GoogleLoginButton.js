import React from "react";
import { GoogleLogin } from "@react-oauth/google";

const GoogleLoginButton = ({ onSuccess }) => {

  const handleSuccess = (credentialResponse) => {
    console.log("Google Token:", credentialResponse);

    if (onSuccess) {
      onSuccess(credentialResponse);
    }
  };

  const handleError = () => {
    console.log("Google Login Failed");
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={handleError}
      />
    </div>
  );
};

export default GoogleLoginButton;