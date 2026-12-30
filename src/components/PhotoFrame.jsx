import { motion } from "framer-motion";
import "./PhotoFrame.css";

// "slotStyle" positions this photo within the orbit (set by the parent layout);
// the inner motion.figure only handles its own float/hover animation, so the two never fight over "transform".
// "onExpand" opens the tapped photo/video in the full-screen lightbox.
function PhotoFrame({
  type = "image",
  src,
  caption,
  rotate = 0,
  slotStyle,
  floatDelay = 0,
  floatDuration = 6,
  onExpand,
}) {
  return (
    <div className="photo-slot" style={slotStyle}>
      <motion.figure
        className="photo-frame"
        role="button"
        tabIndex={0}
        aria-label={caption ? `Ampliar: ${caption}` : "Ampliar recuerdo"}
        onClick={onExpand}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onExpand?.();
          }
        }}
        initial={{ opacity: 0, scale: 0.6, y: 30, rotate }}
        animate={{
          opacity: 1,
          scale: 1,
          y: [0, -10, 0],
          rotate,
        }}
        transition={{
          opacity: { duration: 0.8, delay: floatDelay * 0.2 },
          scale: { duration: 0.8, delay: floatDelay * 0.2 },
          y: {
            duration: floatDuration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: floatDelay,
          },
        }}
        whileHover={{ scale: 1.08, rotate: 0, zIndex: 20 }}
      >
        <div className="photo-frame__image-wrap">
          {type === "video" ? (
            <video
              src={src}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                e.currentTarget.nextElementSibling.style.display = "flex";
              }}
            />
          ) : (
            <img
              src={src}
              alt={caption || "Un recuerdo juntos"}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                e.currentTarget.nextElementSibling.style.display = "flex";
              }}
            />
          )}
          <div className="photo-frame__placeholder">{type === "video" ? "🎬" : "📷"}</div>
        </div>
        {caption && <figcaption>{caption}</figcaption>}
      </motion.figure>
    </div>
  );
}

export default PhotoFrame;
