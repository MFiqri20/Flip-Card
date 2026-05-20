import { motion } from "motion/react";
import { useState } from "react";
import card from '../src/card.png'

// interface FlipCardProps {
//     front : React.ReactNode;
//     back  : React.ReactNode;
//     className: string;
// }

function FlipCard({ nominal } : any) {
  
  const [flipped, setFlipped] = useState(false);
  return (
    <div className="min-h-screen flex justify-evenly items-center bg-gray-800">
      <div
        className="perspective-[1000px] cursor-pointer"
        onClick={() => setFlipped((f) => !f)}
      >
        <motion.div   
          className=" w-50 h-50 transform-3d"
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ type: "tween", stiffness: 260, damping: 22 }}
        >
          <div className="absolute inset-0 backface-hidden rounded-2xl bg-violet-500 flex flex-col items-center justify-center gap-3 p-6 shadow-xl h-72">
          </div>

          <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl bg-emerald-500 flex flex-col items-center justify-center gap-3 p-6 h-72 shadow-xl">
            <span className="text-5xl">✨</span>
            <h2 className="text-white text-lg font-semibold">Selamat</h2>
            <p className="text-sm font-display text-center">
              Anda Mendapatkan 2.000 Rp
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default FlipCard;

// export default Flip;
