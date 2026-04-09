import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { playSound } from "../lib/sounds";

const cards = [
  {
    id: 1,
    front: "😊",
    back: "Your smile literally lights up my entire world. Never stop shining!",
    color: "bg-pink-100",
    rotation: -5,
  },
  {
    id: 2,
    front: "💖",
    back: "I love how your eyes sparkle when you talk about things you love.",
    color: "bg-pink-200",
    rotation: 3,
  },
  {
    id: 3,
    front: "✨",
    back: "Being around you makes even the most ordinary days feel like magic.",
    color: "bg-pink-300",
    rotation: -2,
  },
];

export default function PolaroidGallery({ onNext }: { onNext: () => void }) {
  const [flipped, setFlipped] = useState<number[]>([]);

  const toggleFlip = (id: number) => {
    playSound("pop");
    setFlipped(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="flex flex-col items-center gap-8 md:gap-12 w-full max-w-4xl px-4 py-8">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl md:text-5xl font-bold text-pink-600 text-center leading-tight"
      >
        My favorite things about you
      </motion.h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 w-full justify-items-center">
        {cards.map((card) => (
          <motion.div
            key={card.id}
            initial={{ scale: 0, rotate: card.rotation }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.05, rotate: card.rotation + (card.id % 2 === 0 ? 2 : -2) }}
            transition={{ delay: card.id * 0.15, type: "spring" }}
            className="relative w-full max-w-[200px] aspect-[4/5] cursor-pointer perspective-1000"
            onClick={() => toggleFlip(card.id)}
          >
            <motion.div
              animate={{ rotateY: flipped.includes(card.id) ? 180 : 0 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 200, damping: 20 }}
              className="w-full h-full relative preserve-3d"
            >
              {/* Front */}
              <div className="absolute inset-0 backface-hidden bg-white p-3 shadow-xl flex flex-col gap-2 rounded-sm border border-pink-50">
                <div className={`w-full h-[70%] ${card.color} flex items-center justify-center text-5xl rounded-xs`}>
                  {card.front}
                </div>
                <div className="flex-1 flex items-center justify-center">
                  <div className="w-16 h-1.5 bg-gray-100 rounded-full" />
                </div>
              </div>

              {/* Back */}
              <div 
                className="absolute inset-0 backface-hidden bg-white p-4 md:p-6 shadow-xl flex items-center justify-center text-center text-pink-700 font-medium rotateY-180 rounded-sm border border-pink-50"
              >
                <p className="text-base md:text-lg leading-relaxed">{card.back}</p>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      <motion.p 
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-pink-400 text-sm md:text-base font-medium"
      >
        Tap the cards to flip them!
      </motion.p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          playSound("click");
          onNext();
        }}
        className="bg-pink-500 text-white px-10 py-4 rounded-full font-bold shadow-lg flex items-center gap-2 text-lg"
      >
        One more thing <span>→</span>
      </motion.button>
    </div>
  );
}
