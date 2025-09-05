import React from "react";
import UserHeader from "../headers/UserHeader";

function DashboardUser() {
  return (
    <>
      <UserHeader />
      <div className="container mt-5">
        <h2>User Dashboard</h2>
        <p>Welcome! Here you can manage and add your own leads.</p>
      </div>
    </>
  );
}

export default DashboardUser;
