import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Footer, Navbar } from "../../components";
import { auth } from "../firebase/firebase-config";
import { signInWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        navigate(-1); // Redirect to the last page
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setSuccess("Login successful! Redirecting...");
      setTimeout(() => navigate(-1), 2000);
    } catch (error) {
      setError("Error logging in: " + error.message);
    }
  };

  return (
    <>
      <Navbar />
      <div className="login-container">
        <h1 className="login-title">Login</h1>
        <hr />
        {error && <div className="login-alert login-alert-danger">{error}</div>}
        {success && <div className="login-alert login-alert-success">{success}</div>}
        <div className="login-row">
          <div className="login-col">
            <form onSubmit={handleLogin}>
              <div className="login-form-group">
                <label htmlFor="email">Email address</label>
                <input
                  type="email"
                  className="login-form-control"
                  id="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="login-form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  className="login-form-control"
                  id="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="login-form-group">
                <p>
                  New Here? <Link to="/register" className="login-register-link">Register</Link>
                </p>
              </div>
              <div className="login-text-center">
                <button className="login-button btn btn-dark" type="submit">
                  Login
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Login;
