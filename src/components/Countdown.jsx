import { useEffect, useRef, useState } from "react";

function getNextNewYear() {
  const now = new Date();
  return new Date(now.getFullYear() + (now.getMonth() === 0 && now.getDate() === 1 ? 0 : 1), 0, 1);
}

function getTimeLeft() {
  const diff = getNextNewYear().getTime() - Date.now();
  const clamped = Math.max(diff, 0);
  return {
    days: Math.floor(clamped / (1000 * 60 * 60 * 24)),
    hours: Math.floor((clamped / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((clamped / (1000 * 60)) % 60),
    seconds: Math.floor((clamped / 1000) % 60),
  };
}

// A small countdown to midnight on New Year's Day.
// Fires "onReachZero" once, the moment it hits 00:00:00:00, so the parent can celebrate.
function Countdown({ onReachZero }) {
  const [time, setTime] = useState(getTimeLeft);
  const hasFiredRef = useRef(false);

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  const isNewYear = time.days === 0 && time.hours === 0 && time.minutes === 0 && time.seconds === 0;

  useEffect(() => {
    if (isNewYear && !hasFiredRef.current) {
      hasFiredRef.current = true;
      onReachZero?.();
    }
  }, [isNewYear, onReachZero]);

  if (isNewYear) {
    return (
      <div className="countdown countdown--done" aria-label="¡Ya es Año Nuevo!">
        <span className="countdown__done-text">🎉 ¡Feliz Año Nuevo! 🎉</span>
      </div>
    );
  }

  const units = [
    { label: "días", value: time.days },
    { label: "horas", value: time.hours },
    { label: "min", value: time.minutes },
    { label: "seg", value: time.seconds },
  ];

  return (
    <div className="countdown" aria-label="Cuenta regresiva para el Año Nuevo">
      {units.map((u) => (
        <div className="countdown__unit" key={u.label}>
          <span className="countdown__value">{String(u.value).padStart(2, "0")}</span>
          <span className="countdown__label">{u.label}</span>
        </div>
      ))}
    </div>
  );
}

export default Countdown;
