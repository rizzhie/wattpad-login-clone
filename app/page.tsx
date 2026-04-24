"use client";

import { useState } from "react";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Login submitted!");
  };

  return (
    <div className="page-wrapper">
      <div className="card">

        {/* Logo */}
        <h1 className="logo">wattpad</h1>

        {/* Title */}
        <h2 className="title">Log in to Wattpad</h2>

        {/* Google Login Button */}
        <button className="google-btn" type="button">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="20" height="20">
            <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.2l6.7-6.7C35.7 2.5 30.2 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.8 6.1C12.4 13.1 17.8 9.5 24 9.5z"/>
            <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4 7.1-10 7.1-17z"/>
            <path fill="#FBBC05" d="M10.4 28.6A14.6 14.6 0 0 1 9.5 24c0-1.6.3-3.1.7-4.6L2.6 13.3A24 24 0 0 0 0 24c0 3.8.9 7.4 2.6 10.7l7.8-6.1z"/>
            <path fill="#34A853" d="M24 48c6.2 0 11.5-2 15.3-5.5l-7.5-5.8c-2.1 1.4-4.7 2.3-7.8 2.3-6.2 0-11.5-3.6-13.6-9l-7.8 6.1C6.6 42.6 14.6 48 24 48z"/>
            <path fill="none" d="M0 0h48v48H0z"/>
          </svg>
          Log in with Google
        </button>

        {/* Divider */}
        <div className="divider">
          <span>or</span>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="form">
          <input
            type="text"
            placeholder="Username or Email"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="input"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="input"
            required
          />
          <button type="submit" className="login-btn">
            Log in
          </button>
        </form>

        {/* Forgot Password */}
        <a href="#" className="forgot">Forgot password?</a>

        {/* Signup Divider */}
        <div className="signup-divider" />

        {/* Sign Up */}
        <p className="signup-text">
          Don&apos;t have an account?{" "}
          <a href="#" className="signup-link">Sign up</a>
        </p>
      </div>

      {/* Footer */}
      <footer className="footer">
        <a href="#">Terms</a>
        <a href="#">Privacy</a>
        <a href="#">Help</a>
      </footer>

      <style jsx>{`
        /* ── Base ── */
        .page-wrapper {
          min-height: 100vh;
          background-color: #f0f0f0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 20px;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
            Helvetica, Arial, sans-serif;
          box-sizing: border-box;
        }

        /* ── Card ── */
        .card {
          background: #ffffff;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          padding: 40px 48px;
          width: 100%;
          max-width: 520px;
          display: flex;
          flex-direction: column;
          align-items: center;
          box-sizing: border-box;
        }

        /* ── Logo ── */
        .logo {
          font-size: 36px;
          font-weight: 800;
          color: #ff6122;
          margin: 0 0 20px 0;
          letter-spacing: -0.5px;
        }

        /* ── Title ── */
        .title {
          font-size: 22px;
          font-weight: 700;
          color: #1c1c1c;
          margin: 0 0 24px 0;
        }

        /* ── Google Button ── */
        .google-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 12px 20px;
          border: 1.5px solid #d0d0d0;
          border-radius: 6px;
          background: #fff;
          font-size: 15px;
          color: #333;
          cursor: pointer;
          transition: background 0.15s, border-color 0.15s;
        }

        .google-btn:hover {
          background: #f7f7f7;
          border-color: #bbb;
        }

        /* ── Divider ── */
        .divider {
          width: 100%;
          display: flex;
          align-items: center;
          margin: 20px 0;
          gap: 12px;
          color: #aaa;
          font-size: 14px;
        }

        .divider::before,
        .divider::after {
          content: "";
          flex: 1;
          height: 1px;
          background: #e0e0e0;
        }

        /* ── Form ── */
        .form {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        /* ── Inputs ── */
        .input {
          width: 100%;
          padding: 13px 16px;
          border: 1.5px solid #d0d0d0;
          border-radius: 6px;
          font-size: 15px;
          color: #333;
          outline: none;
          box-sizing: border-box;
          transition: border-color 0.15s;
        }

        .input::placeholder {
          color: #aaa;
        }

        .input:focus {
          border-color: #ff6122;
        }

        /* ── Login Button ── */
        .login-btn {
          width: 100%;
          padding: 14px;
          background: #ff6122;
          color: #fff;
          border: none;
          border-radius: 6px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          margin-top: 4px;
          transition: background 0.15s;
        }

        .login-btn:hover {
          background: #e55510;
        }

        /* ── Forgot Password ── */
        .forgot {
          margin-top: 16px;
          font-size: 14px;
          color: #555;
          text-decoration: none;
        }

        .forgot:hover {
          text-decoration: underline;
        }

        /* ── Signup Section ── */
        .signup-divider {
          width: 100%;
          height: 1px;
          background: #e0e0e0;
          margin: 20px 0;
        }

        .signup-text {
          font-size: 15px;
          color: #555;
          margin: 0;
        }

        .signup-link {
          color: #ff6122;
          font-weight: 600;
          text-decoration: none;
        }

        .signup-link:hover {
          text-decoration: underline;
        }

        /* ── Footer ── */
        .footer {
          margin-top: 24px;
          display: flex;
          gap: 24px;
        }

        .footer a {
          font-size: 13px;
          color: #888;
          text-decoration: none;
        }

        .footer a:hover {
          text-decoration: underline;
        }

        /* ── Mobile Responsive ── */
        @media (max-width: 560px) {
          .page-wrapper {
            padding: 0;
            justify-content: flex-start;
          }

          .card {
            padding: 40px 24px;
            border-radius: 0;
            box-shadow: none;
            min-height: 100vh;
            justify-content: center;
          }

          .logo {
            font-size: 30px;
          }

          .title {
            font-size: 19px;
          }

          .footer {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
