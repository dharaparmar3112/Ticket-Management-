import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/dashboard.css";

function Navbar({ setUser }) {
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem("currentUser")) || { role: "customer" };

  const handleLogout = () => {
    if (setUser) setUser(null);
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm sticky-top">
      <div className="container-fluid">
        <span className="navbar-brand mb-0 h1" style={{ cursor: "pointer" }} onClick={() => navigate(currentUser.role === "admin" ? "/admin" : "/customer")}>
          TicketSystem
        </span>
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="navbarSupportedContent"
          aria-expanded={showMenu ? "true" : "false"}
          aria-label="Toggle navigation"
          onClick={() => setShowMenu(!showMenu)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${showMenu ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <button className="btn btn-link nav-link" onClick={() => { setShowMenu(false); navigate(currentUser.role === "admin" ? "/admin" : "/customer"); }}>
                Dashboard
              </button>
            </li>
            {currentUser.role !== "admin" && (
            <li className="nav-item">
              <button className="btn btn-link nav-link" onClick={() => { setShowMenu(false); navigate("/create-ticket"); }}>
                Create Ticket
              </button>
            </li>
            )}
            <li className="nav-item">
              <button className="btn btn-outline-danger nav-link" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;