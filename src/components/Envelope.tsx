import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Mail } from "lucide-react";
import { playSound } from "../lib/sounds";

export default function Envelope({ onRead }: { onRead: () => void }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex flex-col items-center gap-8 px-4">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.05, rotate: 2 }}
        className="relative w-64 h-48 cursor-pointer"
        onClick={() => {
          if (!isOpen) {
            playSound("paper");
            setIsOpen(true);
            setTimeout(onRead, 1000);
          }
        }}
      >
        <motion.div
          animate={isOpen ? { rotateX: 180, y: -20 } : {}}
          className="absolute inset-0 bg-pink-300 rounded-lg shadow-xl z-20 origin-top"
        >
          <div className="absolute inset-0 flex items-center justify-center">
             <Mail className="w-12 h-12 text-white" />
          </div>
        </motion.div>
        
        <div className="absolute inset-0 bg-pink-200 rounded-lg shadow-inner z-10" />
        
        <motion.div
          animate={isOpen ? { y: -40 } : {}}
          className="absolute inset-x-4 top-4 bottom-4 bg-white rounded shadow-sm z-15"
        />
      </motion.div>
      
      <p className="text-pink-600 text-2xl font-bold">Tap to read letter</p>
    </div>
  );
}

export function Letter({ onComplete }: { onComplete: () => void }) {
  return (
    <div className="px-4 w-full max-w-md">
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full bg-white p-6 md:p-10 shadow-2xl rounded-lg flex flex-col gap-6 relative"
      >
      <div className="absolute -top-4 -left-4 w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center text-2xl">💝</div>
      
      <h2 className="text-3xl font-bold text-pink-600">For you,</h2>
      
      <div className="space-y-4 text-pink-800 text-xl leading-relaxed">
        <p>
          I wanted to make something a little different for you, just to remind you how much you mean to me.
        </p>
        <p>
          Thank you for being my person. Thank you for the laughs, the patience, and for sharing your world with me.
        </p>
        <p>
          You are genuinely wonderful, and I hope this little surprise made you smile today.
        </p>
      </div>

      <div className="pt-6 border-t border-pink-100 flex justify-center">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onComplete}
          className="bg-pink-500 text-white px-8 py-3 rounded-full font-bold shadow-lg"
        >
          One last thing
        </motion.button>
      </div>
    </motion.div>
    </div>
  );
}
