import React from "react";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#0f459d",
        color: "#e2e8f0",
        padding: "50px 20px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: "30px",
        }}
      >
        <div>
          <h2
            style={{
              color: "white",
              fontWeight: "900",
              marginBottom: "15px",
            }}
          >
            AR INFOTEK
          </h2>
          <p>
            Practical, mentor-led online IT training to accelerate your career.
          </p>
        </div>

        <div>
          <h3 style={{ color: "#ff891c" }}>Programs</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li>AWS Architect</li>
            <li>Data Science</li>
            <li>DevOps</li>
          </ul>
        </div>

        <div>
          <h3 style={{ color: "#ff891c" }}>Company</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li>Why Us</li>
            <li>Instructors</li>
            <li>Testimonials</li>
          </ul>
        </div>

        <div>
          <h3 style={{ color: "#ff891c" }}>Legal</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li>Terms</li>
            <li>Privacy</li>
          </ul>
        </div>
      </div>

      <div
        style={{
          textAlign: "center",
          marginTop: "40px",
          paddingTop: "20px",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          fontSize: "13px",
        }}
      >
        © 2025 AR INFOTEK – All rights reserved.
      </div>
    </footer>
  );
}