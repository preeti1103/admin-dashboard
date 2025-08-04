import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import AnalyticsChart from "../components/AnalyticsChart";
import "../styles/Dashboard.css";

function Dashboard() {
    return (
        <div className="dashboard">
            <Sidebar />
            <div className="dashboard-content">
                <Navbar />
                <h2>Dashboard Overview</h2>
                <div className="chart-container">
                    <AnalyticsChart />
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
