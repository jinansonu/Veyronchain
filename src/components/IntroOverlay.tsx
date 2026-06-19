import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const LogoStar = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M12 0C12 9.5 10.5 12 0 12C10.5 12 12 14.5 12 24C12 14.5 13.5 12 24 12C13.5 12 12 9.5 12 0Z" />
  </svg>
);

export default function IntroOverlay() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 7500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ backgroundColor: '#453831' }}
          animate={{ backgroundColor: '#D6CEC3' }}
          transition={{ duration: 1.5, delay: 1, ease: 'linear' }}
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center pointer-events-none overflow-hidden"
        >
          {/* Bottom Right Star that fades out as background lights up */}
          <motion.div
            initial={{ opacity: 0.3 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            className="absolute bottom-10 right-10 text-[#D6CEC3]"
          >
            <LogoStar className="w-10 h-10" />
          </motion.div>

          <motion.div
            initial={{ scale: 1, opacity: 1 }}
            animate={{ scale: 150, opacity: 0 }}
            transition={{ duration: 1.5, delay: 5.8, ease: [0.7, 0, 0.3, 1] }}
            className="flex flex-col items-center origin-[50%_45%]"
          >
            <motion.img
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5, delay: 1.5, ease: "easeOut" }}
              alt="VC Monogram"
              className="w-64 md:w-[28rem] h-auto object-contain mix-blend-multiply"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCtN1FXzRzUeTSz5R1FWViQvKiWxYuBuucbut0rKOL-4oDnMFv0-Vy6wOQ_g_80f4SBEzx1SCv-FG3NhjQsE1zgY_C69lFlV3HJ7jd9wW7zgwxJLyge873-rlyJXVUbyxdbUQxWp1IQ1mcNPESpn5pTu3KtLuij76ONolfh66Yz4lSIdlV_t-bP0nKRmr2upyIQlJCzH3neeyXKCV9BmAHmMUqMSBV1CIt1cnSGbblo7QuiyI7TfJA17MbhR6Uz_RPCK3rGKgURjs"
            />
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5, delay: 3.2, ease: "easeOut" }}
              className="flex flex-col items-center mt-4"
            >
              <div className="font-display text-xl md:text-2xl tracking-[0.25em] font-medium text-[#2d2621] mb-4">
                VEYRONCHAIN
              </div>
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5, delay: 4.2, ease: "easeOut" }}
                className="flex items-center gap-4 opacity-80 text-[#2d2621]"
              >
                <div className="h-[1px] bg-current w-16 md:w-20"></div>
                <LogoStar className="w-4 h-4 md:w-5 md:h-5" />
                <div className="h-[1px] bg-current w-16 md:w-20"></div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
