import "./Navbar.css";
import { FaRegClock } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="navbar">

      <div className="logo">
        <FaRegClock className="logo-icon"/>
        <h2>Modern Flip Clock</h2>
      </div>

      <div className="theme">
        <label>Theme</label>
        <select>
          <option>Glass (Apple)</option>
          <option>Dark</option>
          <option>Light</option>
        </select>
      </div>
    </nav>
  );
};

export default Navbar;