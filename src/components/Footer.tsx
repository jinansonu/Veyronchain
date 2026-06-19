import React from 'react';
import { motion } from 'motion/react';

export default function Footer() {
  return (
    <footer className="bg-espresso text-ivory pt-32 pb-16 px-10 md:px-20 overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center text-center"
      >
        <span className="font-display text-4xl md:text-5xl tracking-[0.15em] font-medium mb-16 opacity-80">
          VEYRONCHAIN
        </span>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-y-12 gap-x-8 w-full border-y border-ivory/10 py-16 mb-16">
          <FooterLink href="#" text="COLLECTIONS" />
          <FooterLink href="#" text="JOURNAL" />
          <FooterLink href="#" text="ABOUT" />
          <FooterLink href="#" text="CONTACT" />
          <FooterLink href="#" text="SHIPPING" />
          <FooterLink href="#" text="RETURNS" />
          <FooterLink href="#" text="INSTAGRAM" />
        </div>
        
        <div className="w-full flex flex-col lg:flex-row justify-between items-center gap-8 opacity-40">
          <p className="font-headline-sm italic text-lg tracking-widest">Built For Presence. Crafted For Legacy.</p>
          <p className="font-label-caps text-[9px] tracking-[0.4em]">© 2024 VEYRONCHAIN. ALL RIGHTS RESERVED.</p>
        </div>
      </motion.div>
    </footer>
  );
}

function FooterLink({ href, text }: { href: string; text: string }) {
  return (
    <a className="font-label-caps text-[10px] tracking-[0.3em] relative group inline-block mx-auto" href={href}>
      <span className="relative z-10 group-hover:text-sage transition-colors duration-300">{text}</span>
      <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-px bg-sage group-hover:w-full transition-all duration-300 ease-out"></span>
    </a>
  );
}
