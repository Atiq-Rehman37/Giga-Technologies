import React, { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Signup = () => {
  const nameRef = useRef();
  const emailRef = useRef();

  const passwordRef = useRef();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formdata = {
      name: nameRef.current.value,
      email: emailRef.current.value,
      password: passwordRef.current.value,
    };

    try {
      const response = await fetch("http://localhost:5000/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formdata),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("User registered successfully!");
        navigate("/login");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Network error, please try again later");
    }

    // Clear form fields
    nameRef.current.value = "";
    emailRef.current.value = "";
    passwordRef.current.value = "";
  };

  return (
    <div className="container-fluid bg-dark text-light min-vh-100 d-flex align-items-center py-4">
      <div className="row w-100 justify-content-center align-items-center g-4">
        {/* Form Section */}
        <div className="col-12 col-md-6 col-lg-5 order-1 order-md-2">
          <div className="card shadow p-4">
            <h3 className="text-center mb-4">Create an Account</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  Full Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  ref={nameRef}
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email address
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  ref={emailRef}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  ref={passwordRef}
                  placeholder="Enter your password"
                  required
                  autoComplete="new-password"
                />
              </div>

              <div className="d-grid">
                <button type="submit" className="btn btn-primary">
                  Sign Up
                </button>
              </div>

              <p className="text-center mt-3">
                Already have an account?{" "}
                <Link to="/login" className="text-decoration-none">
                  Login here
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
        <div className="col-12 col-md-6 col-lg-5 text-center order-2 order-md-1">
          <img
            src="./SignupImage.png"
            alt="Signup"
            className="img-fluid rounded"
            style={{ maxHeight: "500px", objectFit: "cover" }}
          />
        </div>
      </div>
    </div>
  );
};

export default Signup;
