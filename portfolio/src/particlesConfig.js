// src/particlesConfig.js

const particlesConfig = {
  background: {
    color: {
      value: "#111827", // CRUCIAL: Set the background color here (hex for gray-900)
    },
  },
  fpsLimit: 60,
  interactivity: {
    events: {
      onHover: {
        enable: true,
        mode: "repulse",
      },
      resize: true,
    },
    modes: {
      repulse: {
        distance: 120, // Increased distance for a more noticeable effect
        duration: 0.4,
      },
    },
  },
  particles: {
    color: {
      value: "#6b7280", // Brighter particle color (gray-500)
    },
    links: {
      color: "#6b7280", // Brighter link color (gray-500)
      distance: 150,
      enable: true,
      opacity: 0.3, // Increased opacity for better visibility
      width: 1,
    },
    collisions: {
      enable: true,
    },
    move: {
      direction: "none",
      enable: true,
      outModes: {
        default: "bounce",
      },
      random: false,
      speed: 0.5,
      straight: false,
    },
    number: {
      density: {
        enable: true,
        area: 800,
      },
      value: 60, // Slightly fewer particles for a cleaner look
    },
    opacity: {
      value: 0.3, // Increased opacity for better visibility
    },
    shape: {
      type: "circle",
    },
    size: {
      value: { min: 1, max: 2 },
    },
  },
  detectRetina: true,
};

export default particlesConfig;