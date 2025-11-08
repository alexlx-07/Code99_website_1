// src/components/Navbar.jsx
import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import "./navbar.css";
import logo from "../image/logo.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // close dropdown when clicking outside
  useEffect(() => {
    function handleOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  // toggle on click
  function toggleDropdown(e) {
    e.preventDefault();
    setOpen((p) => !p);
  }

  return (
    <header className="header">
      <div className="container">
        <div className="logo-section">
          <img src={logo} alt="Logo" className="logo" />
          <span className="brand-name">Code99 IT Academy</span>
        </div>

        <nav className="nav">
          <Link to="/" className="active">HOME</Link>

          {/* Click dropdown */}
          <div className="dropdown" ref={dropdownRef}>
            <a href="#" onClick={toggleDropdown} className="dropbtn">
              COURSES {open ? "▴" : "▾"}
            </a>

            <div className={`dropdown-content ${open ? "show" : ""}`}>
              <Link to="/courses/full-stack-java" onClick={() => setOpen(false)}>Full Stack Java</Link>
              <Link to="/courses/python" onClick={() => setOpen(false)}>Python</Link>
              <Link to="/courses/web-development" onClick={() => setOpen(false)}>Web Development</Link>
              <Link to="/courses/ui-ux" onClick={() => setOpen(false)}>UI/UX</Link>
              <Link to="/courses/digital-marketing" onClick={() => setOpen(false)}>Digital Marketing</Link>
            </div>
          </div>

          <Link to="/services">SERVICES</Link>
          <Link to="/blog">BLOG</Link>
          <Link to="/contact">CONTACT</Link>
        </nav>

        <div className="phone-section">
          <a href="tel:+916374510754" className="call-button">
            {/* svg same as before */}
            <svg xmlns="http://www.w3.org/2000/svg" className="icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h2.2a1 1 0 01.98.804l.34 1.69a1 1 0 01-.217.873l-1.2 1.6a11.042 11.042 0 005.516 5.516l1.6-1.2a1 1 0 01.873-.217l1.69.34A1 1 0 0119 15.8V18a2 2 0 01-2 2h-1C8.268 20 4 15.732 4 10V9a2 2 0 01-1-4z"/>
            </svg>
            <span>+91 63 745 10 754</span>
          </a>
        </div>
      </div>

      {/* mobile nav (optional) */}
      <div className="mobile-nav">
        <nav>
          <Link to="/">HOME</Link>
          <Link to="/courses">COURSES</Link>
          <Link to="/services">SERVICES</Link>
          <Link to="/blog">BLOG</Link>
          <Link to="/contact">CONTACT</Link>
        </nav>
      </div>
    </header>
  );
}

// import React, { useState, useRef, useEffect } from "react";
// import { Link } from "react-router-dom";
// import "./navbar.css";
// import logo from'../image/logo.png'
// // import logo from "./logo.png"; // adjust path based on actual file

// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   const dropdownRef = useRef(null);

//   useEffect(() => {
//     function handleOutside(e) {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
//         setOpen(false);
//       }
//     }
//     document.addEventListener("mousedown", handleOutside);
//     return () => document.removeEventListener("mousedown", handleOutside);
//   }, []);

//   function toggleDropdown(e) {
//     e.preventDefault();
//     setOpen((p) => !p);
//   }

//   return (
//     <header className="header">
//       <div className="container">
//         <div className="logo-section">
//           <img src={logo} alt="Logo" className="logo" />
//           <span className="brand-name">Code99 IT Academy</span>
//         </div>

//         <nav className="nav">
//           <Link to="/" className="active">HOME</Link>

//           <div className="dropdown" ref={dropdownRef}>
//             {/* use button so it doesn't change URL */}
//             <button className="dropbtn" onClick={toggleDropdown} aria-expanded={open}>
//               COURSES {open ? "▴" : "▾"}
//             </button>

//             <div className={`dropdown-content ${open ? "show" : ""}`}>
//               <Link to="/courses/full-stack-java" onClick={() => setOpen(false)}>Full Stack Java</Link>
//               <Link to="/courses/python" onClick={() => setOpen(false)}>Python</Link>
//               <Link to="/courses/web-development" onClick={() => setOpen(false)}>Web Development</Link>
//               <Link to="/courses/ui-ux" onClick={() => setOpen(false)}>UI/UX</Link>
//               <Link to="/courses/digital-marketing" onClick={() => setOpen(false)}>Digital Marketing</Link>
//             </div>
//           </div>

//           <Link to="/services">SERVICES</Link>
//           <Link to="/blog">BLOG</Link>
//           <Link to="/contact">CONTACT</Link>
//         </nav>

//         <div className="phone-section">
//           <a href="tel:+916374510754" className="call-button">
//             <svg xmlns="http://www.w3.org/2000/svg" className="icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
//               <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h2.2a1 1 0 01.98.804l.34 1.69a1 1 0 01-.217.873l-1.2 1.6a11.042 11.042 0 005.516 5.516l1.6-1.2a1 1 0 01.873-.217l1.69.34A1 1 0 0119 15.8V18a2 2 0 01-2 2h-1C8.268 20 4 15.732 4 10V9a2 2 0 01-1-4z"/>
//             </svg>
//             <span>+91 63 745 10 754</span>
//           </a>
//         </div>
//       </div>

//       <div className="mobile-nav">
//         <nav>
//           <Link to="/">HOME</Link>
//           <Link to="/courses">COURSES</Link>
//           <Link to="/services">SERVICES</Link>
//           <Link to="/blog">BLOG</Link>
//           <Link to="/contact">CONTACT</Link>
//         </nav>
//       </div>
//     </header>
//   );
// }
