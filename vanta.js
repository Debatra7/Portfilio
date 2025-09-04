document.addEventListener("DOMContentLoaded", () => {
  VANTA.GLOBE({
    el: "#vanta-globe",
    mouseControls: true,
    touchControls: true,
    gyroControls: false,
    minHeight: 200.0,
    minWidth: 200.0,
    scale: 1.0,
    scaleMobile: 1.0,
    color: 0x667eea,
    color2: 0x764ba2,
    backgroundColor: 0x0a0a0a,
    size: 1.0,
    speed: 0.8,
  });
});
