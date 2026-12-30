import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { letter } from "../data/content";
import "./Letter.css";

// The centerpiece: a sealed envelope that opens into the full letter.
function Letter() {
  const [isOpen, setIsOpen] = useState(false);

  const paragraphs = letter.body.split("\n\n");

  return (
    <div className="letter-slot">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.button
            key="envelope"
            type="button"
            className="envelope"
            onClick={() => setIsOpen(true)}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.3 } }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            aria-label="Abrir la carta"
          >
            <span className="envelope__flap" />
            <span className="envelope__body">
              <span className="envelope__seal">💌</span>
              <span className="envelope__hint">Toca para abrir</span>
            </span>
          </motion.button>
        ) : (
          <motion.div
            key="paper"
            className="paper"
            initial={{ opacity: 0, y: 40, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, y: 40, scale: 0.9 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <button
              type="button"
              className="paper__close"
              onClick={() => setIsOpen(false)}
              aria-label="Cerrar la carta"
            >
              ✕
            </button>
            <h1 className="paper__heading">{letter.heading}</h1>
            <div className="paper__body">
              {paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <p className="paper__signature">{letter.signature}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Letter;
