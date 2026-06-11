import { useEffect, useState } from "react";
import "./BirthdayCard.css";

export default function BirthdayCard() {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const generatedHearts = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      size: 15 + Math.random() * 25,
    }));

    setHearts(generatedHearts);
  }, []);

  return (
    <div className="birthday-container">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="floating-heart"
          style={{
            left: `${heart.left}%`,
            animationDelay: `${heart.delay}s`,
            fontSize: `${heart.size}px`,
          }}
        >
          ❤️
        </span>
      ))}

      <div className="card">
        <div className="glow"></div>

        <h1>🎂 Happy Birthday My Love 🎂</h1>

        <div className="photo-frame">
          <img
            src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600"
            alt="Birthday"
          />
        </div>

        <p className="message">
          To the most beautiful girl in my life,
          <br />
          Thank you for filling my days with happiness, love, and endless
          smiles.
          <br />
          May your birthday be as wonderful and magical as you are.
          <br />
          ❤️ I Love You ❤️
        </p>

        <button
          className="love-btn"
          onClick={() => alert("Forever & Always ❤️")}
        >
          Click for a Surprise
        </button>
      </div>
    </div>
  );
}
