import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const images = [
  "/products/slider/minibar-nuts.jpeg",
  "/products/slider/allIndP.jpg",
  "/products/slider/yanjuice.jpeg",
  "/products/slider/dailydelight2.jpg",
  "/products/slider/dusit-chips.jpg",
]; 

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);
    
  return (
    <div className="relative h-[80vh] w-full overflow-hidden rounded-xl mb-6">
      <AnimatePresence>
        <motion.img
            key={images[index]}
            src={images[index]}
            onError={(e) => (e.currentTarget.style.display = "none")}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full object-cover"
            alt="Hero Slide"
            />
      </AnimatePresence>

      {/* Overlay text (optional) */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white bg-black/40">
        <h1 className="text-5xl font-bold mb-4">Supplying Quality Products</h1>
        <p className="text-xl mb-2">
          Premium nuts, confectionery, and minibar essentials for luxury resorts
        </p>
      </div>
    </div>
  );
}
