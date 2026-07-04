 import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Mediverse</div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/products">Products</Link></li>
        <li><Link to="/stock">Stock Check</Link></li>
        <li><Link to="/appointment">Book Appointment</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li>
          <Link to="/login" className="login-btn">
            Login
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;