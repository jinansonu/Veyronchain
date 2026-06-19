import React from 'react';
import { motion } from 'motion/react';

export default function Journal() {
  return (
    <section id="journal" className="py-32 px-10 md:px-20 bg-cream border-t border-divider">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-24 flex justify-between items-end border-b border-divider pb-8"
      >
        <h2 className="font-headline-lg text-4xl lg:text-5xl uppercase text-espresso">The Journal</h2>
        <a className="font-label-caps text-xs tracking-[0.2em] relative group overflow-hidden" href="#journal">
          <span className="relative z-10 group-hover:text-sage transition-colors duration-300">VIEW ALL ENTRIES</span>
          <span className="absolute bottom-0 left-0 w-full h-px bg-sage origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"></span>
        </a>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-32">
        <JournalItem 
          title="The Mathematics of Movement" 
          desc="Exploring the engineering principles behind the Chrono Vessel's silent rotation." 
          src="https://lh3.googleusercontent.com/aida/AP1WRLvG3KFXVgok-aBLWEUrO-pQaVCpmwh39TTNlyAlu-Lh3rgMPgHP8_wsJ0doTbzr86z0a9op89gwSY_JkWLXJYqomZGCtyWnBcUjv7qj6Ugo-IEQ__ljm27u8PzBWloUTmk7SaUWEMc0IaWTRIIJ7CWxr-4Sy_zrYLHEUB-oxDsgjGEnALhuRpqE2_pKuwVxMfyy7oXBqBNz1jfSFCsnDIwUcvnh4tt8trj-8wb68BJPCf93TaPz-Ipas6I"
          delay={0.1}
        />
        <JournalItem 
          title="Architecture for the Wrist" 
          desc="Why the structural integrity of a chain dictates the confidence of the walk." 
          src="https://lh3.googleusercontent.com/aida/AP1WRLttTLkXde16-dPYTlsJgfpwsNvStogUqi-8mf4mnNbLBH3RFynM7lrwg1Z31gLnHjtxBRsPW74_r29_Lt6dSdBRKVsRXCCbhheUYylSElSRffUlPh4M4ifGBI5mhS65cfFhpo7AZANBxhQByuBLMipQl-q1ab3gKrjXMXbthz9fxO3SYKaKkzaavKMtbo6_QFbeT_yQnKXRN9Giasz5Lp_b76Y6wjOuDMiO4gI58vaMyTAYOkzXEpI1HAU"
          delay={0.3}
        />
      </div>
    </section>
  );
}

function JournalItem({ title, desc, src, delay }: { title: string; desc: string; src: string; delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className="group cursor-pointer"
    >
      <div className="overflow-hidden mb-10 h-[600px] relative">
        <motion.img 
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          alt={title} 
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-[filter] duration-700" 
          src={src}
        />
        <div className="absolute inset-0 bg-espresso/10 transition-opacity duration-300 group-hover:opacity-0" />
      </div>
      <h4 className="font-headline-md text-3xl uppercase mb-6 text-espresso group-hover:text-sage transition-colors duration-300">
        {title}
      </h4>
      <p className="font-body-md text-espresso/60 mb-8 max-w-md leading-relaxed">
        {desc}
      </p>
      <span className="font-label-caps text-[10px] tracking-[0.3em] border-b border-espresso/20 pb-2 group-hover:border-espresso transition-colors duration-300">
        READ JOURNAL
      </span>
    </motion.div>
  );
}
