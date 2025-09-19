import React, { useRef, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";
import { toast } from "react-toastify";

const Login = () => {
  const emailRef = useRef();
  const passwordRef = useRef();
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formdata = {
      email: emailRef.current.value,
      password: passwordRef.current.value,
    };

    try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formdata),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Login successful!");
        navigate("/dashboard");
      } else {
        toast.error(data.message || "Login failed. Please try again.");
        return;
      }

      // Save user in context
      login(data.token);

      // Clear inputs
      emailRef.current.value = "";
      passwordRef.current.value = "";

      // Redirect
    } catch (err) {
      console.error(err.message);
    }
  };

  return (
    <div className="container-fluid bg-dark text-light min-vh-100 d-flex align-items-center py-4">
      <div className="row w-100 justify-content-center align-items-center g-4">
        {/* Form Section */}
        <div className="col-12 col-md-6 col-lg-5">
          <div className="card shadow p-4">
            <h3 className="text-center mb-4">Login</h3>
            <form onSubmit={handleSubmit}>
              {/* Email */}
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email address
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  ref={emailRef}
                  required
                  placeholder="Enter your email"
                />
              </div>

              {/* Password */}
              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  ref={passwordRef}
                  required
                  placeholder="Enter your password"
                />
              </div>

              {/* Submit */}
              <div className="d-grid">
                <button type="submit" className="btn btn-primary">
                  Login
                </button>
              </div>

              <p className="text-center mt-3">
                Don't have an account?{" "}
                <Link to="/signup" className="text-decoration-none">
                  Sign up here
                </Link>
              </p>

              <p className="text-center mt-3">
                Back To Home Page?{" "}
                <Link to="/" className="text-decoration-none">
                  Home
                </Link>
              </p>
            </form>
          </div>
        </div>

        {/* Image Section */}
        <div className="col-12 col-md-6 col-lg-5 text-center">
          <img
            src="./loginImg.png"
            alt="Login"
            className="img-fluid rounded"
            style={{ maxHeight: "500px", objectFit: "cover" }}
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
