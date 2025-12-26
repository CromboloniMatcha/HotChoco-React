import { motion } from "framer-motion";
import TypingText from "./TypingText";
import Mug from "./Mug";

export default function Main() {
  return (
    <motion.section
      className="main"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
    >
      <div className="content">
        <TypingText
          title="Hey…"
          text="It’s okay to rest for a moment. You’ve been fighting for so long."
        />
        <Mug />
      </div>
    </motion.section>
  );
}
