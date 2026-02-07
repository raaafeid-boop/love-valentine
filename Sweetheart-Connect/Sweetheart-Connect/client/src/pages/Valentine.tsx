import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { HeartRain } from "@/components/HeartRain";
import { useCreateResponse } from "@/hooks/use-responses";
import { Heart, Stars, Music } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

// Helper to get query params safely
const useQuery = () => {
  const search = window.location.search;
  return new URLSearchParams(search);
};

export default function Valentine() {
  const query = useQuery();
  const name = query.get("name") || "বাবুইপাখি"; // Default name
  const [accepted, setAccepted] = useState(false);
  const { mutate: logResponse } = useCreateResponse();
  const audioRef = useRef<HTMLAudioElement>(null);
  
  // Dodge logic state
  const [noBtnPos, setNoBtnPos] = useState({ x: 0, y: 0 });
  const [dodgeCount, setDodgeCount] = useState(0);
  const [isDodging, setIsDodging] = useState(false);
  const { toast } = useToast();

  const handleNoHover = () => {
    // Move button to random position
    const x = (Math.random() - 0.5) * 300; // -150 to 150
    const y = (Math.random() - 0.5) * 300; // -150 to 150
    setNoBtnPos({ x, y });
    setDodgeCount((prev) => prev + 1);
    setIsDodging(true);
  };

  const handleNoClick = () => {
    // If they manage to click it, treat it as a yes but cheeky
    toast({
      title: "Nice try! 😉",
      description: "You can't say no to me!",
      duration: 3000,
    });
    handleYes();
  };

  const handleYes = () => {
    setAccepted(true);
    
    // Play music
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.error("Audio playback failed:", e));
    }

    // Fire celebratory confetti
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff69b4', '#ff1493', '#ffffff']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff69b4', '#ff1493', '#ffffff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
    
    // Log the response API call
    logResponse({ name });
  };

  // Determine scaling based on dodge count
  // Yes grows, No shrinks
  const yesScale = 1 + (dodgeCount * 0.2); 
  const noScale = Math.max(0.1, 1 - (dodgeCount * 0.1));

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-red-50 to-pink-100 flex flex-col items-center justify-center p-4 overflow-hidden relative selection:bg-pink-200">
      <HeartRain />
      
      <audio 
        ref={audioRef}
        src="https://s3.amazonaws.com/audio.musicbakery.com/demos/MusicBakery19930839gol.mp3"
        loop
      />
      
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 pointer-events-none" />

      <AnimatePresence mode="wait">
        {!accepted ? (
          <motion.div 
            key="question"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 0.5 }}
            className="z-10 w-full max-w-lg text-center"
          >
            <div className="mb-8 relative inline-block">
              {/* Cute bouncing heart icon */}
              <motion.div
                animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="bg-white p-4 rounded-full shadow-xl shadow-pink-200/50 text-primary border-4 border-pink-100"
              >
                <Heart className="w-16 h-16 fill-current" />
              </motion.div>
              <motion.div 
                className="absolute -top-2 -right-4 text-yellow-400"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              >
                <Stars className="w-8 h-8 fill-current" />
              </motion.div>
            </div>

            <h1 className="text-4xl md:text-6xl font-hand text-foreground mb-6 leading-tight drop-shadow-sm">
              Hey <span className="text-primary underline decoration-wavy decoration-2 underline-offset-4">{name}</span>,
              <br />
              will you be my Valentine? 🌹
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-12 font-medium">
               {dodgeCount > 2 ? "Don't be shy... just say yes! 😘" : "Please say yes, it would make my world!"}
            </p>

            <div className="flex flex-col md:flex-row gap-6 items-center justify-center min-h-[120px] relative">
              <motion.div 
                layout
                animate={{ scale: yesScale }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                className="z-20"
              >
                <Button 
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-white text-xl md:text-2xl px-12 py-8 rounded-full shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-all font-hand"
                  onClick={handleYes}
                >
                  {dodgeCount > 4 ? "Yes! (Obviously) 💖" : "Yes! 💖"}
                </Button>
              </motion.div>

              <motion.div
                layout
                animate={{ 
                  x: noBtnPos.x, 
                  y: noBtnPos.y,
                  scale: noScale,
                  opacity: dodgeCount > 6 ? 0 : 1
                }}
                transition={{ type: "spring", stiffness: 500, damping: 20 }}
                onMouseEnter={handleNoHover}
                onTouchStart={handleNoHover} // Mobile support for dodging
                className="z-10"
              >
                <Button 
                  variant="outline"
                  size="lg"
                  className="bg-white border-2 border-muted-foreground/20 text-muted-foreground hover:bg-gray-50 text-lg px-8 py-6 rounded-full"
                  onClick={handleNoClick}
                  disabled={dodgeCount > 6}
                >
                  {dodgeCount > 0 ? "No 😢" : "No"}
                </Button>
              </motion.div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", duration: 0.8, delay: 0.2 }}
            className="z-10 w-full max-w-2xl bg-white/80 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl shadow-pink-200 border border-white/50 text-center mx-4"
          >
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex justify-center gap-4 mb-6"
            >
              <span className="text-4xl animate-bounce delay-100">🎉</span>
              <span className="text-4xl animate-bounce delay-200">💝</span>
              <span className="text-4xl animate-bounce delay-300">🥰</span>
            </motion.div>

            <h2 className="text-4xl md:text-5xl font-hand text-primary mb-6">
              Yay! You said YES! 💕
            </h2>
            
            <div className="space-y-4 text-lg md:text-xl text-gray-700 leading-relaxed font-body">
              <p>
                You've just made me the happiest person in the world! 
                You make every day feel like Valentine's Day.
              </p>
              <p className="font-semibold text-foreground">
                I love you more than words can say.
              </p>
              <div className="py-6">
                <div className="h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent w-full" />
              </div>
              <p className="font-hand text-2xl text-primary font-bold">
                Happy Valentine's Day, {name}! 🌹
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="fixed bottom-4 text-xs text-primary/30 font-mono">
        Made with ❤️ for you
      </div>
    </div>
  );
}
