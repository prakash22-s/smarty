import { Link, NavLink } from "react-router-dom";

const linkStyle = ({ isActive }) => ({
  padding: "8px 12px",
  borderRadius: 8,
  textDecoration: "none",
  fontWeight: 600,
  background: isActive ? "#eef2ff" : "transparent"
});

export default function Navbar() {
  return (
    <header style={{ borderBottom: "1px solid #eee", marginBottom: 16 }}>
      <nav style={{
        display: "flex", alignItems: "center",
        gap: 12, maxWidth: 960, margin: "0 auto", padding: 16
      }}>
        <Link to="/" style={{ fontWeight: 800, fontSize: 18 }}>CivIQ</Link>
        <div style={{ display: "flex", gap: 8 }}>
          <NavLink to="/" style={linkStyle}>Home</NavLink>
          <NavLink to="/report" style={linkStyle}>Report Issue</NavLink>
          <NavLink to="/dashboard" style={linkStyle}>Dashboard</NavLink>
          <NavLink to="/profile" style={linkStyle}>Profile</NavLink>
        </div>
      </nav>
    </header>
  );
}
