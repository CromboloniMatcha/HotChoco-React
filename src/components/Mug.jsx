import { motion, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";

export default function Mug() {
  const [warm, setWarm] = useState(false);
  const [egg, setEgg] = useState(false);
  const timer = useRef(null);

  const startPress = () => {
    timer.current = setTimeout(() => setEgg(true), 2000);
  };

  const endPress = () => {
    clearTimeout(timer.current);
  };

  return (
    <div className="mug-area">
      <motion.img
        src="/Mug.png"
        alt="Hot Chocolate"
        className="mug"
        whileTap={{ scale: 0.95 }}
        animate={warm ? { scale: 1.1 } : { scale: 1 }}
        transition={{ duration: 0.6 }}
        onClick={() => setWarm(true)}
        onMouseDown={startPress}
        onMouseUp={endPress}
        onMouseLeave={endPress}
        onTouchStart={startPress}
        onTouchEnd={endPress}
      />

      <AnimatePresence>
        {warm && (
          <motion.p
            className="message"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            Thank you for not giving up.
          </motion.p>
        )}

        {egg && (
          <motion.p
            className="egg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            I’m always proud of you.
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
