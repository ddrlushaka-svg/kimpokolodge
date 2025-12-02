import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import img1 from "../images/hotel.jpg";
import img2 from "../images/place.jpg";
import img3 from "../images/env.jpg";

const slides = [
  {
    id: 1,
    image: img1,
    title: "Bienvenue à KIMPOKO LODGE",
    text: "Un séjour d'exception vous attend dans un cadre unique."
  },
  {
    id: 2,
    image: img2,
    title: "Confort & Élégance",
    text: "Découvrez nos chambres modernes et chaleureuses."
  },
  {
    id: 3,
    image: img3,
    title: "Un Service d’Excellence",
    text: "Nous vous offrons une expérience inoubliable."
  }
];

export function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[90vh] overflow-hidden text-white">
      
      <AnimatePresence>
        <motion.div
          key={slides[index].id}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <img
            src={slides[index].image}
            className="object-cover w-full h-full"
            alt="slide"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center bg-black/40">
        <motion.h2
          key={slides[index].title}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-5xl font-bold"
        >
          {slides[index].title}
        </motion.h2>

        <motion.p
          key={slides[index].text}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl text-xl"
        >
          {slides[index].text}
        </motion.p>

        {/* BOUTON BLEU */}
        <a
          href="#rooms"
          className="inline-block px-10 py-3 mt-6 text-lg font-semibold text-white transition bg-blue-600 rounded-full shadow-lg hover:bg-blue-700"
        >
          Réserver maintenant
        </a>
      </div>

      <div className="absolute flex gap-3 -translate-x-1/2 bottom-6 left-1/2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-4 h-4 rounded-full transition-all ${
              i === index ? "bg-white scale-125" : "bg-white/40"
            }`}
          ></button>
        ))}
      </div>

    </div>
  );
}
