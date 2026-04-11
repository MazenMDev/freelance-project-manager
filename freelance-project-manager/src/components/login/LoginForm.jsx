import React from "react";
import { Link } from "react-router-dom";
import waveSvg from "../../assets/wave-haikei.svg";

const LoginForm = () => {
  return (
    <>
      <div className="login-container">
        <div className="left-section">
          <p className="login-eyebrow">Freelance Project Manager</p>
          <h1 className="login-title">Login</h1>
          <p className="login-subtitle">Continue where you left off.</p>

          <form action="" className="login-form">
            <input type="email" placeholder="example@example.com" />
            <input type="password" placeholder="Password" />
            <button type="submit">Login</button>
          </form>

          <p className="register-prompt">
            Don't have an account?{"  "}
            <Link to="/register" className="register-link">
              Register
            </Link>
          </p>
        </div>

        <div className="right-section">
          <img className="wave-hero" src={waveSvg} alt="Decorative top wave" />
          <p className="welcome-label">Productive workflow</p>
          <h2 className="welcome-title">Welcome back</h2>
          <p className="welcome-copy">
            Please login to your account to manage your freelance projects and
            stay organized.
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

export default LoginForm;
