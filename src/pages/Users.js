import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import UsersTable from "../components/UsersTable";
import AddUserForm from "../components/AddUserForm";
import "../styles/Users.css";

function Users() {
    return (
        <div className="dashboard">
            <Sidebar />
            <div className="dashboard-content">
                <Navbar />
                <h2>Users</h2>
                <AddUserForm />
                <UsersTable />
            </div>
        </div>
    );
}

export default Users;
