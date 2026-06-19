import React, { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'motion/react';
import { cn } from '../lib/utils';
import NavigationDrawer from './NavigationDrawer';

export default function Header() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [hasSeenIntro] = useState(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem('hasSeenIntro') === 'true';
    }
    return false;
  });

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: hasSeenIntro ? 0 : 2.5, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed top-0 w-full py-6 px-10 border-b border-white/0 flex items-center justify-between z-50 transition-all duration-500",
        isScrolled ? "bg-cream/80 backdrop-blur-md border-divider py-4" : "bg-transparent border-divider"
      )}
    >
      <div className="flex items-center gap-8 lg:gap-12 w-1/3">
        <NavigationDrawer />
        
        <nav className="hidden lg:flex gap-12">
          <a className="font-label-caps text-[11px] tracking-[0.25em] relative group overflow-hidden" href="#collections">
            <span className="relative z-10 group-hover:opacity-60 transition-opacity">COLLECTIONS</span>
            <span className="absolute bottom-0 left-0 w-full h-[1px] bg-espresso origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></span>
          </a>
          <a className="font-label-caps text-[11px] tracking-[0.25em] relative group overflow-hidden" href="#about">
            <span className="relative z-10 group-hover:opacity-60 transition-opacity">ABOUT</span>
            <span className="absolute bottom-0 left-0 w-full h-[1px] bg-espresso origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></span>
          </a>
        </nav>
      </div>
      
      <div className="w-1/3 flex justify-center">
        <a href="/" className="flex items-center justify-center">
          <span className={cn("font-display tracking-[0.15em] font-medium transition-all duration-500", isScrolled ? "text-xl md:text-2xl" : "text-2xl md:text-3xl")}>
            VEYRONCHAIN
          </span>
        </a>
      </div>
      
      <div className="flex items-center justify-end gap-12 w-1/3">
        <nav className="hidden lg:flex gap-12">
          <a className="font-label-caps text-[11px] tracking-[0.25em] relative group overflow-hidden" href="#journal">
            <span className="relative z-10 group-hover:opacity-60 transition-opacity">JOURNAL</span>
            <span className="absolute bottom-0 left-0 w-full h-[1px] bg-espresso origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></span>
          </a>
        </nav>
        <a className="font-label-caps text-[11px] tracking-[0.25em] relative group overflow-hidden" href="#">
          <span className="relative z-10 group-hover:opacity-60 transition-opacity">CART [0]</span>
          <span className="absolute bottom-0 left-0 w-full h-[1px] bg-espresso origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></span>
        </a>
      </div>
    </motion.header>
  );
}
