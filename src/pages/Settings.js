import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "../styles/Settings.css";

function Settings() {
    return (
        <div className="dashboard">
            <Sidebar />
            <div className="dashboard-content">
                <Navbar />
                <h2>Settings</h2>
                <p>Profile and app settings go here.</p>
            </div>
        </div>
    );
}

export default Settings;
