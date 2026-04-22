import { Link } from "react-router-dom";
import "./Navbar.css";

import Home from "../pages/Home";
import About from "../pages/About";

const Navbar = () => {
  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="About">Sobre</Link>
    </nav>
  );
};

export default Navbar;
