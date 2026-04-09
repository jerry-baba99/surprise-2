import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { playSound } from "../lib/sounds";

const messages = [
  "Scanning for beauty...",
  "Checking smile levels...",
  "Measuring cuteness...",
  "Detecting sweetness...",
  "Analyzing vibe...",
  "Almost there...",
];

export default function Scanner({ onComplete }: { onComplete: () => void }) {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
      playSound("click");
    }, 1500);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 1;
      });
    }, 60);

    return () => {
      clearInterval(interval);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="relative w-64 h-64">
        {/* Outer hand-drawn circle */}
        <div className="absolute inset-0 hand-drawn-border border-pink-200" />
        
        {/* Scanning line */}
        <motion.div
          animate={{
            top: ["0%", "100%", "0%"],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute left-0 right-0 h-1 bg-pink-400 shadow-[0_0_15px_rgba(244,114,182,0.8)] z-10"
        />

        {/* Circular progress */}
        <svg className="w-full h-full -rotate-90">
          <circle
            cx="128"
            cy="128"
            r="110"
            fill="transparent"
            stroke="currentColor"
            strokeWidth="8"
            className="text-pink-100"
          />
          <motion.circle
            cx="128"
            cy="128"
            r="110"
            fill="transparent"
            stroke="currentColor"
            strokeWidth="8"
            strokeDasharray="691"
            animate={{ strokeDashoffset: 691 - (691 * progress) / 100 }}
            className="text-pink-500"
          />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          >
            <Heart className="w-12 h-12 text-pink-500 fill-pink-500" />
          </motion.div>
        </div>
      </div>

      <div className="h-12 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={messages[index]}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-2xl text-pink-600 font-bold"
          >
            {messages[index]}
          </motion.p>
        </AnimatePresence>
      </div>
      
      <p className="text-pink-400">{progress}%</p>
    </div>
  );
}
