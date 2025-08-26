import React, { useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      Swal.fire({
        title: "Creating Account...",
        text: "Please wait while we set up your account",
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        },
      });

      const response = await fetch("http://localhost:8080/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

        // ✅ Backend error msg read
       if (!response.ok) {
      let errorMsg = "Registration failed";
      try {
        const errorData = await response.json(); // 🔥 parse backend JSON
        errorMsg = errorData.message || errorMsg; // show only message
      } catch {
        errorMsg = "Registration failed";
      }
      throw new Error(errorMsg);
    }

      
      const data = await response.text();


      await Swal.fire({
        icon: "success",
        title: "Welcome Aboard! 🎉",
        text: "Your account has been created successfully",
        confirmButtonColor: "#4f46e5",
      });

      setName("");
      setEmail("");
      setPassword("");
    } catch (error) {
      await Swal.fire({
        icon: "error",
        title: "Registration Failed",
        text: error.message || "An error occurred during registration",
        confirmButtonColor: "#4f46e5",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-modal-backdrop">
        <form onSubmit={handleRegister} className="register-form animate-modal">
          <h2 className="animate-text">Register</h2>
          <div className="form-floating animate-up">
            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="input-field"
            />
            <label className="input-label">Name</label>
          </div>
          <div className="form-floating animate-up delay-1">
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="input-field"
            />
            <label className="input-label">Email</label>
          </div>
          <div className="form-floating animate-up delay-2">
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="input-field"
            />
            <label className="input-label">Password</label>
          </div>
          <button type="submit" className="submit-btn animate-up delay-3" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
          <p className="auth-link animate-up delay-4">
            Already have an account? <Link to="/login">Login here</Link>
          </p>
        </form>
      </div>
    </div>
  );
};
export default Register;