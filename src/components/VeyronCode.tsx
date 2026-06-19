import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export default function VeyronCode() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const text = "THE VEYRONCHAIN CODE";
  const words = text.split(" ");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };
  
  const charVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section ref={containerRef} className="bg-ivory py-32 px-10 md:px-20 border-t border-divider overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <motion.h2 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="font-display-lg text-[80px] lg:text-[10rem] leading-[0.8] tracking-tighter uppercase text-espresso flex flex-wrap max-w-full"
        >
          {words.map((word, wordIndex) => (
            <span key={wordIndex} className="mr-6 mb-4 flex overflow-hidden">
              {word.split("").map((char, charIndex) => (
                <motion.span key={charIndex} variants={charVariants} className="inline-block">
                  {char}
                </motion.span>
              ))}
            </span>
          ))}
        </motion.h2>
        <div className="pt-12 lg:pt-24 max-w-xl">
          <div className="space-y-20">
            <CodeItem 
              num="01" 
              title="PRECISE INTENT" 
              desc={'Every piece begins with a structural problem. We do not design for "beauty"—we design for the weight of existence. If it does not serve the wearer\'s posture, it does not exist.'} 
              delay={0.1}
            />
            <CodeItem 
              num="02" 
              title="MONOLITHIC DURABILITY" 
              desc="Our materials—silver, gold, stone—are selected for their resistance to time. We build for permanence in a world of obsolescence. Your VeyronChain is a vault for your legacy." 
              delay={0.3}
            />
            <CodeItem 
              num="03" 
              title="ARCHITECTURAL ALIGNMENT" 
              desc="Geometry is the only truth. We use mathematical sequences to ensure that every link and every dial is in perfect harmony with the masculine frame. Symmetry is our silence."
              delay={0.5} 
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function CodeItem({ num, title, desc, delay }: { num: string; title: string; desc: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <h4 className="font-label-caps text-xs tracking-[0.4em] text-sage mb-6">
        {num}. {title}
      </h4>
      <p className="font-body-lg text-espresso/80 leading-relaxed">
        {desc}
      </p>
    </motion.div>
  );
}
