import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function IntroOverlay() {
  const [isVisible, setIsVisible] = useState(() => {
    return !sessionStorage.getItem('introPlayed');
  });

  useEffect(() => {
    if (isVisible) {
      sessionStorage.setItem('introPlayed', 'true');
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, 2500); // Unmount at 2.5s
      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[100] bg-cream flex flex-col items-center justify-center pointer-events-none overflow-hidden"
        >
          {/* Outer container for the fade-out and slight scale-up (1.8s -> 2.5s) */}
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            animate={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.7, delay: 1.8, ease: "easeOut" }}
          >
            {/* Inner container for the fade-in and scale-to-normal (0.2s -> 0.8s) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.215, 0.61, 0.355, 1] }} // power3.out equivalent
              className="flex flex-col items-center justify-center"
            >
              <img
                alt="VC Monogram"
                className="w-[120px] md:w-[150px] lg:w-[180px] h-auto object-contain"
                src="/vc-logo.png"
                style={{ color: '#3B2E2A' }}
              />
              
              <div
                className="font-medium tracking-[0.25em] text-[#3B2E2A] mt-[18px] md:mt-[24px] text-[16px] md:text-[20px] lg:text-[22px]"
                style={{ fontFamily: '"Bodoni Moda", serif' }}
              >
                VEYRONCHAIN
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
