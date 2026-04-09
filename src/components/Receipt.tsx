import { motion } from "motion/react";
import { playSound } from "../lib/sounds";

export default function Receipt({ onContinue }: { onContinue: () => void }) {
  const today = new Date().toLocaleDateString('en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="flex flex-col items-center gap-6 px-4"
    >
      <div className="bg-white p-6 md:p-8 shadow-2xl w-full max-w-[320px] relative overflow-hidden">
        {/* Zig-zag top */}
        <div className="absolute top-0 left-0 right-0 h-2 flex">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className="flex-1 h-full bg-[#fff5f7]" style={{ clipPath: 'polygon(50% 100%, 0 0, 100% 0)' }} />
          ))}
        </div>

        <div className="text-center border-b-2 border-dashed border-gray-200 pb-4 mb-4 mt-2">
          <div className="w-10 h-10 bg-pink-500 rounded-sm mx-auto mb-2 flex items-center justify-center text-white font-bold">R</div>
          <h2 className="text-xl font-bold uppercase tracking-widest">Official Report</h2>
          <p className="text-xs text-gray-400">{today}</p>
        </div>

        <div className="space-y-4 font-mono text-sm">
          <div className="flex justify-between">
            <span>ITEM:</span>
            <span className="font-bold">YOU</span>
          </div>
          <div className="flex justify-between">
            <span>CUTENESS:</span>
            <span className="font-bold">UNLIMITED</span>
          </div>
          <div className="flex justify-between">
            <span>SWEETNESS:</span>
            <span className="font-bold">OVERLOAD</span>
          </div>
          <div className="flex justify-between">
            <span>VIBE:</span>
            <span className="font-bold">PERFECT</span>
          </div>
        </div>

        <div className="border-t-2 border-dashed border-gray-200 mt-6 pt-4 text-center">
          <p className="text-lg font-bold uppercase">Total: 100% Lovely</p>
          <div className="mt-4 flex justify-center">
             <div className="w-full h-8 bg-gray-100 rounded flex items-center justify-center overflow-hidden">
                <div className="flex gap-1">
                  {Array.from({ length: 15 }).map((_, i) => (
                    <div key={i} className="w-1 h-4 bg-gray-300 rotate-12" />
                  ))}
                </div>
             </div>
          </div>
        </div>

        {/* Zig-zag bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-2 flex">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className="flex-1 h-full bg-[#fff5f7]" style={{ clipPath: 'polygon(50% 0, 0 100%, 100% 100%)' }} />
          ))}
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onContinue}
        className="bg-pink-500 text-white px-8 py-3 rounded-full font-bold shadow-lg flex items-center gap-2"
      >
        Continue <span>→</span>
      </motion.button>
    </motion.div>
  );
}
