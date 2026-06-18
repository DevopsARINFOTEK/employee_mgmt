import React from "react";


const linkStyle = {
  textDecoration: "none",
  color: "#f0eded", // White font color
  fontWeight: "600",
};

export default function Header() {
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        backgroundColor: "#1633a7",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid #e5e7eb",
        boxShadow: "0 1px 3px rgba(241, 239, 239, 0.92)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "10px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <div
          style={{
            fontSize: "24px",
            fontWeight: "900",
            color: "#f2f3f5",
          }}
        >
          AR INFOTEK
        </div>

        {/* Navigation */}
        <nav
          style={{
            display: "flex",
            gap: "20px",
            alignItems: "center",
          }}
        >
          <a href="#" style={linkStyle}>Home</a>
          <a href="#courses" style={linkStyle}>Courses</a>
          <a href="#why" style={linkStyle}>Why Us</a>
          <a href="#projects" style={linkStyle}>Innovation Labs</a>
          <a href="#internship" style={linkStyle}>Internship</a>
        </nav>

        {/* Buttons */}
        <div style={{ display: "flex", gap: "10px" }}>
          <button
            style={{
              padding: "10px 18px",
              border: "2px solid #e8e2e2",
              color: "#466896",
              background: "white",
              borderRadius: "8px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Talk to Us
          </button>

          <button
            style={{
              padding: "10px 18px",
              background: "#ff891c",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            View Courses
          </button>
        </div>
      </div>
    </header>
  );
}