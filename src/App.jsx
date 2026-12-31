import { useState } from "react";
import Sky from "./components/Sky";
import Letter from "./components/Letter";
import PhotoFrame from "./components/PhotoFrame";
import Countdown from "./components/Countdown";
import Lightbox from "./components/Lightbox";
import Fireworks from "./components/Fireworks";
import { names, media } from "./data/content";
import "./App.css";

// Small, fixed tilt pattern so photos look hand-placed rather than perfectly aligned.
const TILTS = [-8, 6, -5, 9, -7, 4, -9, 7];
const RADIUS_PERCENT = 40;

function getOrbitStyle(index, total) {
  const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
  const top = 50 + RADIUS_PERCENT * Math.sin(angle);
  const left = 50 + RADIUS_PERCENT * Math.cos(angle);
  // Centers the slot on the orbit point without touching "transform",
  // which PhotoFrame's inner motion.figure needs for its own animation.
  return {
    top: `${top}%`,
    left: `${left}%`,
    marginTop: "-70px",
    marginLeft: "-70px",
  };
}

function App() {
  const [expanded, setExpanded] = useState(null);
  const [celebrating, setCelebrating] = useState(false);

  return (
    <div className="app">
      <Sky />

      <header className="app__header">
        <p className="app__eyebrow">Un pequeño regalito para</p>
        <h2 className="app__title">{names.to}</h2>
        <Countdown onReachZero={() => setCelebrating(true)} />
      </header>

      <main className="stage">
        <div className="stage__center">
          <Letter />
        </div>
        <div className="stage__orbit">
          {media.map((item, i) => (
            <PhotoFrame
              key={item.src}
              type={item.type}
              src={item.src}
              caption={item.caption}
              rotate={TILTS[i % TILTS.length]}
              slotStyle={getOrbitStyle(i, media.length)}
              floatDelay={i * 0.4}
              floatDuration={5 + (i % 3)}
              onExpand={() => setExpanded(item)}
            />
          ))}
        </div>
      </main>

      <footer className="app__footer">
        <p>Con cariño, {names.from} 😊</p>
      </footer>

      <Lightbox item={expanded} onClose={() => setExpanded(null)} />
      {celebrating && <Fireworks onDone={() => setCelebrating(false)} />}
    </div>
  );
}

export default App;
