import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const hearts = ["❤️", "💖", "💝", "💕", "💗", "💓", "💘", "💞"];

interface Heart {
  id: number;
  emoji: string;
  left: number;
  duration: number;
  delay: number;
  size: number;
}

export function HeartRain() {
  const [items, setItems] = useState<Heart[]>([]);

  useEffect(() => {
    // Generate static set of hearts to avoid re-rendering loop
    const newHearts: Heart[] = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      emoji: hearts[Math.floor(Math.random() * hearts.length)],
      left: Math.random() * 100,
      duration: Math.random() * 5 + 5, // 5-10s
      delay: Math.random() * 5,
      size: Math.random() * 20 + 10, // 10-30px
    }));
    setItems(newHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {items.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute top-[110vh]"
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: "-120vh",
            opacity: [0, 1, 1, 0],
            rotate: 360,
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
          }}
        >
          {heart.emoji}
        </motion.div>
      ))}
    </div>
  );
}
