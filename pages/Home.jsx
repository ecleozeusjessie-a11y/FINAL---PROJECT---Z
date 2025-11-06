import React, { useEffect, useRef, useState } from "react";
import { Container, Button } from "react-bootstrap";
import { useNavigate } from "react-router";

function Home() {
  const navigate = useNavigate();
  const canvasRef = useRef(null);
  const [darkMode, setDarkMode] = useState(true);
  const [loaded, setLoaded] = useState(false);

  // === Trigger Fade-in Animation ===
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  // === Floating Particle Background ===
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let particles = [];
    const numParticles = 40;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2 + 1,
        dx: (Math.random() - 0.5) * 0.5,
        dy: (Math.random() - 0.5) * 0.5,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = darkMode ? "rgba(0,255,204,0.7)" : "rgba(0,150,255,0.5)";
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const update = () => {
      particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });
    };

    const animate = () => {
      draw();
      update();
      requestAnimationFrame(animate);
    };
    animate();

    return () => window.removeEventListener("resize", resize);
  }, [darkMode]);

  // === Styles ===
  const pageStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    position: "relative",
    overflow: "hidden",
    background: darkMode
      ? "linear-gradient(135deg, #000000, #061d24, #0a2c35, #133b48)"
      : "linear-gradient(135deg, #e3fdfd, #ffffff, #f9ffff)",
    backgroundSize: "300% 300%",
    fontFamily: "'Poppins', sans-serif",
    animation: "gradientShift 15s ease infinite",
    transition: "background 1s ease",
  };

  const canvasStyle = {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    zIndex: 0,
  };

  const cardStyle = {
    position: "relative",
    zIndex: 2,
    background: darkMode ? "rgba(15,15,15,0.8)" : "rgba(255,255,255,0.8)",
    backdropFilter: "blur(20px)",
    WebkitBackdropFilter: "blur(20px)",
    borderRadius: "24px",
    padding: "90px 60px",
    boxShadow: darkMode
      ? "0 0 60px rgba(0, 255, 170, 0.3)"
      : "0 0 40px rgba(0, 150, 255, 0.25)",
    textAlign: "center",
    maxWidth: "540px",
    color: darkMode ? "#e0e0e0" : "#1a1a1a",
    border: darkMode
      ? "1px solid rgba(0,255,170,0.3)"
      : "1px solid rgba(0,150,255,0.2)",
    transition: "all 0.6s ease",
    opacity: loaded ? 1 : 0,
    transform: loaded ? "translateY(0)" : "translateY(40px)",
  };

  const logoContainerStyle = {
    display: "inline-block",
    marginBottom: "25px",
    animation: "logoSpin 10s linear infinite, logoGlow 2s ease-in-out infinite",
  };

  const titleStyle = {
    fontWeight: "700",
    fontSize: "2.6rem",
    marginBottom: "20px",
    background: darkMode
      ? "linear-gradient(90deg, #00ffcc, #00bfff, #4facfe)"
      : "linear-gradient(90deg, #007bff, #00c6ff)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    opacity: loaded ? 1 : 0,
    transform: loaded ? "translateY(0)" : "translateY(30px)",
    transition: "all 1s ease 0.2s",
  };

  const subtitleStyle = {
    fontSize: "1.1rem",
    color: darkMode ? "rgba(255,255,255,0.85)" : "rgba(0,0,0,0.6)",
    marginBottom: "40px",
    lineHeight: "1.6",
    opacity: loaded ? 1 : 0,
    transform: loaded ? "translateY(0)" : "translateY(30px)",
    transition: "all 1s ease 0.4s",
  };

  const buttonStyle = {
    fontSize: "18px",
    padding: "14px 50px",
    borderRadius: "40px",
    border: "none",
    background: darkMode
      ? "linear-gradient(270deg, #00ffcc, #00bfff, #00ff88, #4facfe)"
      : "linear-gradient(270deg, #00bfff, #00c6ff, #007bff)",
    backgroundSize: "400% 400%",
    color: "#fff",
    fontWeight: "600",
    boxShadow: darkMode
      ? "0 0 25px rgba(0, 255, 200, 0.5)"
      : "0 0 25px rgba(0, 150, 255, 0.4)",
    transition: "all 0.4s ease",
    cursor: "pointer",
    animation: "buttonPulse 6s ease infinite",
    opacity: loaded ? 1 : 0,
    transform: loaded ? "translateY(0)" : "translateY(40px)",
    transitionDelay: "0.6s",
  };

  const toggleStyle = {
    position: "absolute",
    top: "25px",
    right: "25px",
    zIndex: 3,
    fontSize: "1.1rem",
    background: "none",
    border: "2px solid rgba(255,255,255,0.4)",
    borderRadius: "30px",
    padding: "8px 18px",
    color: darkMode ? "#00ffcc" : "#007bff",
    cursor: "pointer",
    transition: "all 0.3s ease",
    backdropFilter: "blur(8px)",
  };

  const handleMouseEnter = (e) => {
    e.target.style.transform = "translateY(-4px)";
    e.target.style.boxShadow = darkMode
      ? "0 0 35px rgba(0,255,200,0.8)"
      : "0 0 30px rgba(0,150,255,0.7)";
  };
  const handleMouseLeave = (e) => {
    e.target.style.transform = "translateY(0)";
    e.target.style.boxShadow = darkMode
      ? "0 0 25px rgba(0,255,200,0.5)"
      : "0 0 25px rgba(0,150,255,0.4)";
  };

  return (
    <>
      <style>
        {`
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          @keyframes buttonPulse {
            0% { background-position: 0% 50%; filter: brightness(1); }
            50% { background-position: 100% 50%; filter: brightness(1.25); }
            100% { background-position: 0% 50%; filter: brightness(1); }
          }
          @keyframes logoSpin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes logoGlow {
            0%,100% { filter: drop-shadow(0 0 10px #00ffcc) drop-shadow(0 0 20px #00bfff); }
            50% { filter: drop-shadow(0 0 25px #00ffcc) drop-shadow(0 0 45px #00bfff); }
          }
        `}
      </style>

      <div style={pageStyle}>
        <canvas ref={canvasRef} style={canvasStyle}></canvas>

        {/* Theme Toggle */}
        <button style={toggleStyle} onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>

        <Container style={cardStyle}>
          <div style={logoContainerStyle}>
            <svg
              width="90"
              height="90"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke={darkMode ? "#00ffcc" : "#007bff"}
                strokeWidth="3"
                opacity="0.2"
              />
              <path
                d="M50 10 A40 40 0 0 1 90 50"
                stroke={darkMode ? "#00ffcc" : "#007bff"}
                strokeWidth="5"
                strokeLinecap="round"
              />
              <rect
                x="47"
                y="30"
                width="6"
                height="30"
                rx="3"
                fill={darkMode ? "#00ffcc" : "#007bff"}
              />
              <rect
                x="35"
                y="40"
                width="6"
                height="20"
                rx="3"
                fill={darkMode ? "#00bfff" : "#00c6ff"}
              />
              <rect
                x="59"
                y="35"
                width="6"
                height="25"
                rx="3"
                fill={darkMode ? "#4facfe" : "#00a2ff"}
              />
            </svg>
          </div>

          <h1 style={titleStyle}>Budget Tracker</h1>
          <p style={subtitleStyle}>
            Track your expenses, visualize your savings, and master your
            finances — now with sleek motion and style.
          </p>

          <Button
            style={buttonStyle}
            size="lg"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={() => navigate("/user")}
          >
            Enter Dashboard
          </Button>
        </Container>
      </div>
    </>
  );
}

export default Home;
