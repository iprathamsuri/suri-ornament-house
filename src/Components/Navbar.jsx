import { useState, useRef, useEffect } from "react";
import "./Navbar.css";
import logo from "../assets/SOH.png"; // update path if needed

function Navbar() {
  const [open, setOpen] = useState(false);
  const profileRef = useRef(null);

  // Close profile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        <img src={logo} alt="Suri Ornament House" />
      </div>

      {/* Search Bar */}
      <div className="search-box">
        <input type="text" placeholder="Search jewellery..." />
        <i className="fa fa-search"></i>
      </div>

      {/* Icons */}
      <div className="nav-icons">
        <a href="https://maps.app.goo.gl/iTr62hiQgHRPCpgJ8" ><i className="fa-solid fa-location-dot" title="Locate Us"></i></a>
        <i className="fa-regular fa-heart" title="Favorites"></i>
        <i className="fa-solid fa-cart-shopping" title="Cart"></i>

        {/* Profile */}
        <div className="profile" ref={profileRef}>
          <i
            className="fa-regular fa-user"
            title="Profile"
            onClick={() => setOpen(!open)}
          ></i>

          {open && (
            <div className="profile-dropdown">
              <a href="#">My Profile</a>
              <a href="#">Orders</a>
              <a href="#">Wishlist</a>
              <a href="#">Logout</a>
            </div>
          )}
        </div>
      </div>

    </nav>
  );
}

export default Navbar;
