import "../Styles/Navbar.css";
import { Link } from "react-router-dom";
import Button from "./Button";
import Logo from "../Assets/logo.png";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white px-4 fixed-top shadow-sm">
      <div className="container-fluid">
          <Link to="/" className="navbar-brand">
            <img src={Logo} alt="logo" className="logo-img mb-2" />
          </Link>
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-between" id="navbarNav">
          <ul className="navbar-nav mx-auto text-center text-lg-start">
            <li className="nav-item">
              <Link className="nav-link px-3" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link px-3" to="/about">About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link px-3" to="/courses">Courses</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link px-3" to="/contact">Contact</Link>
            </li>
          </ul> 
          
          <div className="d-flex gap-2 flex-column flex-lg-row align-items-center mt-3 mt-lg-0 ">
            <Link className="link-con" to="/contact">
              <Button title="Contact" className="btn1 w-100 w-lg-auto" />
            </Link>
            <Button title="Account" className="btn2 w-100 w-lg-auto" />
          </div>
        </div>
      </div>
    </nav>
  );
}