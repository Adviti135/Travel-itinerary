import { useEffect, useState } from "react";

const messages = [
  "🌍 Planning Your Trip...",
  "📍 Finding Hidden Gems...",
  "💰 Optimizing Your Budget...",
  "🍜 Discovering Local Food...",
];

export default function LoadingScreen() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.overlay}>
      <h2 style={styles.text}>{messages[index]}</h2>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    height: "100vh",
    width: "100vw",
    backgroundColor: "#0f172a",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    zIndex: 9999,
  },
  text: {
    fontSize: "24px",
    animation: "fade 1s ease-in-out",
  },
};