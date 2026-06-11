import { useEffect, useState, useRef } from "react";

export default function App() {
  const [opened, setOpened] = useState(false);
  const [text, setText] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);
  const [showLove, setShowLove] = useState(false);
  const audioRef = useRef(null);

  const message =
    "Happy Birthday My Love ❤️ You are the most beautiful part of my life. Every smile of yours makes my day brighter. Thank you for being with me through every moment. I love you more than words can ever express.";

  useEffect(() => {
    if (!opened) return;

    let i = 0;

    const timer = setInterval(() => {
      if (i < message.length) {
        setText(message.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 35);

    return () => clearInterval(timer);
  }, [opened]);

  const openCard = () => {
    setOpened(true);
    setShowConfetti(true);

    if (audioRef.current) {
      audioRef.current.play();
    }
  };

  const startDate = new Date("2023-03-21");
  const today = new Date();

  const daysTogether = Math.floor(
    (today - startDate) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className="page">
      <audio
        ref={audioRef}
        src="/music/the_mountain-birthday-490600.mp3"
        loop
      />

      {showConfetti &&
        [...Array(80)].map((_, i) => (
          <span
            key={i}
            className="confetti"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random()}s`,
            }}
          />
        ))}

      {[...Array(25)].map((_, i) => (
        <span
          key={i}
          className="heart"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        >
          ❤️
        </span>
      ))}

      {!opened ? (
        <div className="envelope" onClick={openCard}>
          <div className="cover"></div>
          <div className="letter">
            <h2>For My Love ❤️</h2>
            <p>Tap To Open</p>
          </div>
        </div>
      ) : (
        <div className="card">
          <h1>🎂 Happy Birthday My Love 🎂</h1>

          <img
            src="/photos/m.jpg"
            alt=""
            className="profile"
          />

          <div className="message">
            {text}
            <span className="cursor">|</span>
          </div>

          <div className="timeline">
            <h2>Our Journey ❤️</h2>

            <div className="event">
              <span>🌸March 2023</span>
              <p>The beginning of our beautiful story.</p>
            </div>

            <div className="event">
              <span>💕 {daysTogether} Days Together</span>
              <p>
                Every single day has been special because of
                you.
              </p>
            </div>

            <div className="event">
              <span>🎂 Today</span>
              <p>
                Celebrating the birthday of the most amazing
                girl in my world.
              </p>
            </div>
          </div>

          <div className="gallery">
            <img src="/photos/1.jpg" alt="" />
            <img src="/photos/2.jpg" alt="" />
            <img src="/photos/3.jpg" alt="" />
          </div>
           <button
  className="loveButton"
  onClick={() => setShowLove(true)}
>
  ❤️ Click Me ❤️
</button>
{showLove && (
  <div className="modalOverlay">
    <div className="modal">
      <h2>❤️ Forever & Always ❤️</h2>

      <p>
        No matter where life takes us,
        you'll always be my favorite person.
      </p>

      <button onClick={() => setShowLove(false)}>
        Close
      </button>
    </div>
  </div>
)}
        </div>
      )}
    </div>
  );
}
