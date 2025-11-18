import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";


function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetMessage, setResetMessage] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) => u.email === form.email && u.password === form.password
    );

    if (user) {
      const fakeToken = "fake-jwt-token-" + new Date().getTime();
      localStorage.setItem("token", fakeToken);
      localStorage.setItem("loggedInUser", JSON.stringify(user));

      setSuccess(" Login successful!");
      setTimeout(() => navigate("/dashboard"), 1000);
    } else {
      setError(" Invalid email or password");
    }
  };

  const handleResetPassword = () => {
    if (!resetEmail) {
      setResetMessage(" Please enter your email.");
      return;
    }
    let users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((u) => u.email === resetEmail);

    if (user) {
      setResetMessage(" Password reset link sent to your email!");
    } else {
      setResetMessage(" Email not found.");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div
        className="card shadow p-4"
        style={{ width: "400px", borderRadius: "12px" }}
      >
        <h3 className="text-center mb-4 fw-bold">Login</h3>

        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-1">
            <label className="form-label">Password</label>
            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                className="form-control"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                required
              />
              <span
                className="input-group-text"
                style={{ cursor: "pointer" }}
                onClick={() => setShowPassword(!showPassword)}
              >
                <i
                  className={showPassword ? "bi bi-eye-slash" : "bi bi-eye"}
                ></i>
              </span>
            </div>
          </div>

          
          <div className="mb-3 text-end">
            <button
              type="button"
              className="btn btn-link p-0 text-primary"
              onClick={() => setShowModal(true)}
            >
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            className="btn w-100"
            style={{ background: "#6C63FF", color: "#fff", fontWeight: "bold" }}
          >
            Login
          </button>
        </form>

        <p className="text-center mt-3">
          Don’t have an account?{" "}
          <a href="/register" className="text-primary fw-bold">
            Register
          </a>
        </p>
      </div>

      
      {showModal && (
        <div className="modal fade show d-block" tabIndex="-1" role="dialog">
          <div className="modal-dialog modal-dialog-centered" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Forgot Password</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <label>Enter your registered email</label>
                <input
                  type="email"
                  className="form-control"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="Enter your email"
                />
                {resetMessage && (
                  <div
                    className={`mt-3 alert ${
                      resetMessage.includes("✅")
                        ? "alert-success"
                        : "alert-danger"
                    }`}
                  >
                    {resetMessage}
                  </div>
                )}
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Close
                </button>
                <button className="btn btn-primary" onClick={handleResetPassword}>
                  Send Reset Link
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Login;
