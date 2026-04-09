import { motion } from "motion/react";
import { Heart } from "lucide-react";
import { playSound } from "../lib/sounds";

interface HeartButtonProps {
  onClick: () => void;
  text: string;
  subtext?: string;
}

export default function HeartButton({ onClick, text, subtext }: HeartButtonProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      <motion.button
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        onClick={onClick}
        className="relative w-32 h-32 bg-white rounded-full shadow-xl flex items-center justify-center group cursor-pointer"
      >
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Heart className="w-16 h-16 text-pink-500 fill-pink-500 group-hover:fill-pink-600 group-hover:text-pink-600 transition-colors" />
        </motion.div>
        
        {/* Decorative rings */}
        <motion.div
          animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 border-2 border-pink-200 rounded-full"
        />
      </motion.button>
      
      <div className="text-center">
        <h1 className="text-4xl font-bold text-pink-600 mb-1">{text}</h1>
        {subtext && <p className="text-pink-400 text-lg">{subtext}</p>}
      </div>
    </div>
  );
}
