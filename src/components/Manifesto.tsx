import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Manifesto() {
  const words = "The line we choose to draw.".split(" ");

  return (
    <section id="about" className="py-32 px-10 md:px-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-taupe/10 overflow-hidden">
      <div className="lg:col-span-5">
        <h2 className="font-label-caps text-xs tracking-[0.3em] text-sage mb-6">ABOUT VEYRONCHAIN</h2>
        <h3 className="font-headline-lg text-5xl lg:text-7xl leading-[1.1] uppercase text-espresso flex flex-wrap">
          {words.map((word, i) => (
            <motion.span
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              key={i}
              className="mr-3 overflow-hidden inline-block"
            >
              <span className="inline-block">{word}</span>
            </motion.span>
          ))}
        </h3>
      </div>
      <div className="lg:col-span-6 lg:col-start-7 pt-4">
        <motion.p 
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-body-lg text-xl leading-relaxed text-espresso/80 max-w-xl"
        >
          At VeyronChain, we believe in the gravity of the singular choice. Our pieces are not merely accessories; they are structural anchors for the modern leader. Every link, stone, and movement is calibrated to represent the unwavering alignment between intent and legacy.
        </motion.p>
        
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12"
        >
          <Link 
            to="/collections"
            className="group relative overflow-hidden inline-flex items-center justify-center bg-white text-espresso font-label-caps text-xs tracking-[0.3em] w-72 h-16 shadow-sm"
          >
            <div className="absolute inset-0 bg-espresso -translate-x-[110%] skew-x-[-20deg] group-hover:translate-x-0 group-hover:skew-x-0 transition-all duration-700 ease-[0.16,1,0.3,1] origin-left"></div>
            <span className="relative z-10 flex items-center gap-4 group-hover:text-white transition-colors duration-500">
              EXPLORE COLLECTION
              <ArrowRight className="w-4 h-4 translate-x-0 group-hover:translate-x-2 transition-transform duration-500" />
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
