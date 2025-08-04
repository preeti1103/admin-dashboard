import React, { useContext } from "react";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { ThemeContext } from "../App";
import "../styles/Navbar.css";

function Navbar() {
    const navigate = useNavigate();
    const { darkMode, setDarkMode } = useContext(ThemeContext);

    const handleLogout = async () => {
        await signOut(auth);
        navigate("/");
    };

    return (
        <div className="navbar">
            <h2>Dashboard</h2>
            <div className="navbar-right">
                <button className="theme-btn" onClick={() => setDarkMode(!darkMode)}>
                    {darkMode ? "Light Mode" : "Dark Mode"}
                </button>
                <span>{auth.currentUser?.email}</span>
                <button className="logout-btn" onClick={handleLogout}>
                    Logout
                </button>
            </div>
        </div>
    );
}

export default Navbar;
