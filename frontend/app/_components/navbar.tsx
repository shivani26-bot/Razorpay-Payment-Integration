// components/Navbar.tsx
"use client"; // Make this a Client Component

import Link from "next/link";

interface NavbarProps {
  // You can add more props here in the future if needed
}

const Navbar: React.FC<NavbarProps> = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h1 className="website-name">Edufy</h1>
      </div>
      <div className="navbar-right">
        <ul>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/">Courses</Link>
          </li>
          <li>
            <Link href="/">About</Link>
          </li>
          <li>
            <Link href="/">Contact</Link>
          </li>
        </ul>
      </div>

      <style jsx>{`
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 40px;
          background-color: #1f2937; /* Dark background */
          color: white;
        }

        .navbar-left .website-name {
          font-size: 2rem;
          font-weight: bold;
          letter-spacing: 2px;
          color: #f9fafb; /* Light color for the site name */
          margin: 0;
        }

        .navbar-right ul {
          list-style: none;
          display: flex;
          gap: 30px;
          margin: 0;
        }

        .navbar-right li {
          padding: 5px 10px;
        }

        .navbar-right li a {
          color: #f9fafb;
          text-decoration: none;
          font-size: 1rem;
          font-weight: 500;
          transition: color 0.3s;
        }

        .navbar-right li a:hover {
          color: #3b82f6; /* Hover effect with blue color */
        }

        /* Mobile Responsiveness */
        @media (max-width: 768px) {
          .navbar {
            flex-direction: column;
            align-items: flex-start;
          }

          .navbar-right ul {
            flex-direction: column;
            gap: 15px;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
