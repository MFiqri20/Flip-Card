"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

const CARDS = [
  {
    id: 1,
    icon: "🙏",
    label: "Selamat",
    sub: "Anda Mendapatkan 2.000",
    frontBg: "#EEEDFE",
    frontColor: "#3C3489",
    backBg: "#534AB7",
    backColor: "#EEEDFE",
  },
  {
    id: 2,
    icon: "🗿",
    label: "PRAAANKK",
    sub: "Anda Tidak Mendapatkan apa-apa",
    frontBg: "#E1F5EE",
    frontColor: "#085041",
    backBg: "#1D9E75",
    backColor: "#E1F5EE",
  },
  {
    id: 3,
    icon: "✨",
    label: "Selamat",
    sub: "Anda Mendapatkan 5.000",
    frontBg: "#FAECE7",
    frontColor: "#712B13",
    backBg: "#D85A30",
    backColor: "#FAECE7",
  },
];

const SHUFFLE_DURATION = 3000;
const SHUFFLE_INTERVAL = 250;

function shuffleArray(arr: number[]): number[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function FlipCardDemoShuffel() {
  const [order, setOrder] = useState<number[]>([0, 1, 2]);
  const [shuffling, setShuffling] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const countRef = useRef<ReturnType<typeof setInterval> | null>(null);
  
  const [flipped, setFlipped] = useState<number | null>(null);
  const isAnyFlipped = flipped !== null;

  const stopShuffle = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (countRef.current) clearInterval(countRef.current);
    setShuffling(false);
    setCountdown(0);
  };

  const handleFlipped = (id : number) => {
    if(shuffling) return
    setFlipped((prev) => (prev === id ? null : id))
    console.log("ini id ke : ",id);
  }

  const handleShuffle = () => {
    if (shuffling) return;
    setShuffling(true);
    setFlipped(null)
    setCountdown(3);

    intervalRef.current = setInterval(() => {
      setOrder((prev) => shuffleArray(prev));
    }, SHUFFLE_INTERVAL);

    let secs = 3;
    countRef.current = setInterval(() => {
      secs -= 1;
      setCountdown(secs);
    }, 1000);

    timeoutRef.current = setTimeout(() => {
      stopShuffle();
    }, SHUFFLE_DURATION);
  };

  useEffect(() => () => stopShuffle(), []);

  console.log(shuffling);

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center gap-12 px-6 py-16">
      <div className="flex gap-5 items-end">
        {order.map((cardIdx, pos) => {
          const card = CARDS[cardIdx];

          return (
            <button 
            disabled={shuffling || (isAnyFlipped && flipped !== card.id)}
            onClick={() => handleFlipped(card.id)}
            className="disabled:cursor-not-allowed"
            >
              <motion.div
                key={card.id}
                layout
                layoutId={`card-${card.id}`}
                animate={{ rotateY: flipped === card.id ? 180 : 0 }}
                transition={{ type: "tween", stiffness: 300, damping: 28 }}
                className="perspective-[1000px] cursor-pointer transform-3d"
                // onClick={() => setFlipped((f) => !f)}
              >
                <div className="absolute inset-0 backface-hidden rounded-2xl bg-violet-500 flex flex-col items-center justify-center gap-3 p-6 shadow-xl w-37.5 h-52.5"></div>
                <div
                  className="backface-hidden rotate-y-180 w-37.5 h-52.5 rounded-2xl flex flex-col items-center justify-center gap-3 p-5 shadow-lg select-none"
                  style={{ background: card.frontBg }}
                >
                  <span className="text-4xl">{card.icon}</span>
                  <span
                    className="text-sm font-medium text-center"
                    style={{ color: card.frontColor }}
                  >
                    {card.label}
                  </span>
                  <span
                    className="text-xs text-center opacity-60"
                    style={{ color: card.frontColor }}
                  >
                    {card.sub}
                  </span>
                </div>
              </motion.div>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col items-center gap-3">
        <button
          onClick={handleShuffle}
          disabled={shuffling}
          className="flex items-center gap-2 px-8 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-medium transition-all duration-150"
        >
          <motion.span
            animate={{ rotate: shuffling ? [0, 360] : 0 }}
            transition={{
              duration: 0.4,
              repeat: shuffling ? Infinity : 0,
              ease: "linear",
            }}
            className="inline-block"
          >
            🔀
          </motion.span>
          {shuffling ? `Shuffling… ${countdown}s` : "Shuffle for 3s"}
        </button>

        {shuffling && (
          <div className="w-48 h-1 bg-zinc-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-violet-500 rounded-full"
              initial={{ width: "100%" }}
              animate={{ width: "0%" }}
              transition={{ duration: SHUFFLE_DURATION / 1000, ease: "linear" }}
            />
          </div>
        )}
      </div>

    </div>
  );
}
