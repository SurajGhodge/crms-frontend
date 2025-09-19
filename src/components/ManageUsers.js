import React, { useEffect, useState } from "react";
import { getAllUsers, deleteUser } from "../services/UserService";
import { useNavigate } from "react-router-dom";
import AdminHeader from "./headers/AdminHeader";

function ManageUsers() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  // Fetch all users when the page loads
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = () => {
    getAllUsers()
      .then((response) => setUsers(response.data))
      .catch((error) => console.error("Error fetching users:", error));
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      deleteUser(id)
        .then(() => fetchUsers())
        .catch((error) => console.error("Error deleting user:", error));
    }
  };

  return (
    <>
      <AdminHeader />
      <div className="container mt-4">
        <div className="d-flex justify-content-between mb-3">
          <h2>Manage Users</h2>
          <button
            className="btn btn-success"
            onClick={() => navigate("/users/add")}
          >
            Add User
          </button>
        </div>

        <table className="table table-striped table-bordered">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>
                    <button
                      className="btn btn-primary btn-sm me-2"
                      onClick={() => navigate(`/users/edit/${user.id}`)}
                    >
                      <i class="bi bi-pen-fill "></i> Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(user.id)}
                    >
                      <i class="bi bi-trash3-fill"></i> Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">
                  No Users Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default ManageUsers;
