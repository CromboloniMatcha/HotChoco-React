import { motion } from "framer-motion";
import { useEffect } from "react";
import Snow from "./Snow";

export default function Intro({ onFinish }) {

  // 🔑 KONTROL TIMING SECARA EKSPLISIT
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2800); // setelah bubble selesai animasi

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <motion.section
      className="intro"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <Snow />

      <div className="chat-container">
        <motion.div
          className="chat-bubble left"
          initial={{ x: 0, opacity: 1 }}
          animate={{ x: -260, opacity: 0 }}
          transition={{ delay: 1, duration: 1.2, ease: "easeInOut" }}
        >
          Hi
        </motion.div>

        <motion.div
          className="chat-bubble right"
          initial={{ x: 0, opacity: 1 }}
          animate={{ x: 260, opacity: 0 }}
          transition={{ delay: 1.2, duration: 1.2, ease: "easeInOut" }}
        >
          How’s your life?
        </motion.div>
      </div>
    </motion.section>
  );
}
