import React, { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";
import "../styles/Users.css";

function AddUserForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("User");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name || !email) return alert("Name and Email are required!");

        try {
            await addDoc(collection(db, "users"), { name, email, role });
            setName("");
            setEmail("");
            setRole("User");
            alert("User added successfully!");
        } catch (error) {
            alert("Error adding user: " + error.message);
        }
    };

    return (
        <form className="add-user-form" onSubmit={handleSubmit}>
            <h3>Add New User</h3>
            <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="User">User</option>
                <option value="Manager">Manager</option>
                <option value="Admin">Admin</option>
            </select>
            <button type="submit">Add User</button>
        </form>
    );
}

export default AddUserForm;
