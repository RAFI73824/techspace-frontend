import React, { useContext } from "react";
import { AuthContext } from "../components/AuthContext";

function Profile() {
  const { user } = useContext(AuthContext);

  return (
    <div style={{ padding: "40px" }}>
      <h2>Profile</h2>
      <p>Name: {user?.name || "User"}</p>
      <p>Email: (we will add later)</p>
    </div>
  );
}

export default Profile;