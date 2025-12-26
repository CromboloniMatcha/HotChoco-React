import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Intro from "./components/Intro";
import Main from "./components/Main";
import "./style.css";

export default function App() {
  const [stage, setStage] = useState("intro");

  return (
    <AnimatePresence mode="wait">
      {stage === "intro" && (
        <Intro key="intro" onFinish={() => setStage("main")} />
      )}

      {stage === "main" && <Main key="main" />}
    </AnimatePresence>
  );
}
