 import { FaGoogle, FaApple } from "react-icons/fa";
import ParticlesBackground from "../components/ParticlesBackground";
import "./Login.css";

function Login() {
  return (
    <div className="login-page">

      <ParticlesBackground />

      <div className="login-container">
        <div className="login-card">

          <h1 className="logo">MEDIVERSE</h1>

          <p className="subtitle">
            Welcome To Mediverse
          </p>

          <input
            type="email"
            placeholder="Email or Username"
          />

          <input
            type="password"
            placeholder="Password"
          />

          <button className="login-btn">
            Sign In
          </button>

          <div className="divider">
            OR
          </div>

          <button className="social-btn">
            <FaGoogle />
            Sign in with Google
          </button>

          <button className="social-btn">
            <FaApple />
            Sign in with Apple
          </button>

        </div>
      </div>

    </div>
  );
}

export default Login;