import React from "react";
import { Link } from "react-router-dom";
import waveSvg from "../../assets/wave-haikei.svg";

const RegisterForm = () => {
  return (
    <>
      <div className="login-container">
        <div className="left-section">
          <p className="login-eyebrow">Freelance Project Manager</p>
          <h1 className="login-title">Register</h1>
          <p className="login-subtitle">Create your account to get started.</p>

          <form action="" className="login-form">
            <input type="text" placeholder="Full Name" />
            <input type="email" placeholder="example@example.com" />
            <input type="password" placeholder="Password" />
            <button type="submit">Register</button>
          </form>

          <p className="register-prompt">
            already have an account?{" "}
            <Link to="/login" className="register-link">
              Login
            </Link>
          </p>
        </div>

        <div className="right-section">
          <img className="wave-hero" src={waveSvg} alt="Decorative top wave" />
          <p className="welcome-label">Productive workflow</p>
          <h2 className="welcome-title">Welcome aboard</h2>
          <p className="welcome-copy">
            Join our community of freelancers and start managing your projects
            efficiently.
          </p>
          <img
            className="wave-footer"
            src={waveSvg}
            alt="Decorative bottom wave"
          />
        </div>
      </div>
    </>
  );
};

export default RegisterForm;
