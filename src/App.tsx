import { motion, AnimatePresence } from "motion/react";
import { useState, useRef, useEffect } from "react";
import FloatingHearts from "./components/FloatingHearts";
import HeartButton from "./components/HeartButton";
import Scanner from "./components/Scanner";
import Receipt from "./components/Receipt";
import PolaroidGallery from "./components/PolaroidGallery";
import Envelope, { Letter } from "./components/Envelope";
import confetti from "canvas-confetti";

type Stage = "START" | "SCANNING" | "REPORT" | "POLAROIDS" | "ENVELOPE" | "LETTER" | "FINAL";

export default function App() {
  const [stage, setStage] = useState<Stage>("START");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const startSurprise = () => {
    if (audioRef.current) {
      audioRef.current.play()
        .then(() => {
          setStage("SCANNING");
        })
        .catch(e => {
          console.error("Audio play failed:", e);
          setStage("SCANNING");
        });
    } else {
      setStage("SCANNING");
    }
  };

  const handleFinal = () => {
    setStage("FINAL");
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#f472b6", "#fb7185", "#ffffff"]
    });
  };

  return (
    <div className="min-h-screen w-full flex items-start md:items-center justify-center p-4 pt-12 md:p-8 relative overflow-x-hidden overflow-y-auto">
      {/* Background Music (Hidden) */}
      <audio
        ref={audioRef}
        src="/23.mp3"
        loop
      />

      <FloatingHearts />

      <AnimatePresence mode="wait">
        {stage === "START" && (
          <motion.div
            key="start"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
          >
            <HeartButton 
              onClick={startSurprise} 
              text="Just for you" 
              subtext="Tap to open" 
            />
          </motion.div>
        )}

        {stage === "SCANNING" && (
          <motion.div
            key="scanning"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Scanner onComplete={() => setStage("REPORT")} />
          </motion.div>
        )}

        {stage === "REPORT" && (
          <motion.div
            key="report"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
          >
            <Receipt onContinue={() => setStage("POLAROIDS")} />
          </motion.div>
        )}

        {stage === "POLAROIDS" && (
          <motion.div
            key="polaroids"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full flex justify-center"
          >
            <PolaroidGallery onNext={() => setStage("ENVELOPE")} />
          </motion.div>
        )}

        {stage === "ENVELOPE" && (
          <motion.div
            key="envelope"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.5 }}
          >
            <Envelope onRead={() => setStage("LETTER")} />
          </motion.div>
        )}

        {stage === "LETTER" && (
          <motion.div
            key="letter"
            initial={{ opacity: 0, rotate: -10 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.5 }}
          >
            <Letter onComplete={handleFinal} />
          </motion.div>
        )}

        {stage === "FINAL" && (
          <motion.div
            key="final"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-6"
          >
            <motion.div
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-9xl"
            >
              🐱
            </motion.div>
            <h1 className="text-6xl font-bold text-pink-600">You're the best!</h1>
            <p className="text-2xl text-pink-400 italic">Don't ever forget it ❤️</p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setStage("START")}
              className="text-pink-300 hover:text-pink-500 underline"
            >
              Start over?
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Watermark/Credit */}
      <div className="fixed bottom-4 right-4 text-pink-300 text-sm opacity-50">
        Made with ❤️ by Jerry
      </div>
    </div>
  );
}
