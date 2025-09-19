// Example usage in your profile page
import React from "react";
import ProfileCard from "./ProfileCard";

const UserProfile = () => {
  const name = localStorage.getItem("name") || "John Doe";
  const email = localStorage.getItem("email") || "john@example.com";
  const role = localStorage.getItem("role") || "ROLE_USER";

  return (
    <div className="container">
      <ProfileCard
        name={name}
        email={email}
        role={role}
        imageUrl="https://cdn.pixabay.com/photo/2017/11/10/05/48/user-2935527_960_720.png"
      />
    </div>
  );
};

export default UserProfile;
