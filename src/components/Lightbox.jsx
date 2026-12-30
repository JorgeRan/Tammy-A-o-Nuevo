import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "./Lightbox.css";

// Full-screen preview shown when a photo or video is tapped.
// Videos get sound and controls back here, since this is a deliberate "look closer" action.
function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <button
            type="button"
            className="lightbox__close"
            onClick={onClose}
            aria-label="Cerrar"
          >
            ✕
          </button>
          <motion.div
            className="lightbox__content"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
          >
            {item.type === "video" ? (
              <video
                src={item.src}
                controls
                autoPlay
                loop
                playsInline
                className="lightbox__media"
              />
            ) : (
              <img src={item.src} alt={item.caption || "Un recuerdo juntos"} className="lightbox__media" />
            )}
            {item.caption && <p className="lightbox__caption">{item.caption}</p>}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Lightbox;
