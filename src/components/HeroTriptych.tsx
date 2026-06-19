import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { cn } from '../lib/utils';

interface ColumnProps {
  imageSrc: string;
  title: string;
  actionText: string;
  index: number;
  baseDelay: number;
}

function TriptychColumn({ imageSrc, title, actionText, index, baseDelay }: ColumnProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const moveX = (x - centerX) / 30;
    const moveY = (y - centerY) / 30;
    
    const layer = containerRef.current.querySelector('.depth-layer') as HTMLElement;
    if (layer) {
      layer.style.transform = `translate(${moveX}px, ${moveY}px)`;
    }
  };

  const handleMouseLeave = () => {
    if (!containerRef.current) return;
    const layer = containerRef.current.querySelector('.depth-layer') as HTMLElement;
    if (layer) {
      layer.style.transform = `translate(0px, 0px)`;
    }
  };

  const delay = baseDelay + (index * 0.2);

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "flex-1 relative overflow-hidden transition-[flex] duration-700 ease-out cursor-pointer",
        "group border-r border-divider last:border-r-0 hover:flex-[1.4]"
      )}
    >
      <motion.img
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay, ease: "easeOut" }}
        alt={title}
        src={imageSrc}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-espresso/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: delay + 0.3, ease: [0.215, 0.61, 0.355, 1] }}
        className="absolute inset-x-0 bottom-0 p-16 flex flex-col items-center text-center z-10 depth-layer transition-transform duration-300 ease-out"
      >
        <h2 className="font-headline-md text-3xl text-cream mb-6 tracking-widest uppercase">{title}</h2>
        <div className="w-12 h-px bg-sage mb-8 group-hover:w-24 transition-all duration-500"></div>
        <span className="font-label-caps text-[10px] text-cream tracking-[0.3em] border border-cream/30 px-8 py-4 hover:bg-cream hover:text-espresso transition-colors duration-300">
          {actionText}
        </span>
      </motion.div>
    </div>
  );
}

export default function HeroTriptych() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const [baseDelay, setBaseDelay] = useState(2.3);

  useEffect(() => {
    // If we've already seen intro in this session, don't delay
    if (sessionStorage.getItem('introPlayed')) {
      setBaseDelay(0);
    }
  }, []);

  return (
    <section
      ref={containerRef}
      className="flex w-full h-[100vh] pt-24 overflow-hidden border-b border-divider bg-cream"
    >
      <motion.div style={{ y }} className="flex w-full h-full">
        <TriptychColumn 
          index={0}
          baseDelay={baseDelay}
          title="The Architectural Chain" 
          actionText="ACQUIRE" 
          imageSrc="https://lh3.googleusercontent.com/aida/AP1WRLvJVbN8JgvB_BVPwJNIYqdSpPCYuGAtvAQ6_zTGcKoWofolNOOXmZgsPkZMxTEEUbocFX3J6xm2XY9NI1LvheipvL2FEMZWRmMkzYYFHWY__wd7h0ME0XsyFWHw_KvZs1K4z3Lv9LLXLKrOCEyi7khJ9eDGCZ9Hy_qhe1y_KHdiWkhFprUTgRZNw7FdYTiYC7MDIxICdmZSSdyUCXKKMfa4P4cfQJ2uwjGmTZNHpUSLggEPRkw98bagLAY" 
        />
        <TriptychColumn 
          index={1}
          baseDelay={baseDelay}
          title="The Legacy Ring" 
          actionText="SPECIFY" 
          imageSrc="https://lh3.googleusercontent.com/aida/AP1WRLvZFscIqXYbTJZ6LlHmcDzhwM5I6uyPOjfkNUfiFy1pF36DroCdqlTA8Aci63gSxh_VTIJRNbzHq0Tyms5G2gn7tjwUZOJ1yjJDv98OCkVRGm_ngIIE1rffP65YATctxAo5RZ31918A1Ohv_lZcF7Jn-UI8pSqjoskMynNut7zIbmBzxT6XpmhdGAlh-_Ug79Ez-OlDGYsjyNYRkIMO_zCyJ9xs8eaY40zhbQlCL5uDXPADt93R1-iBIKM" 
        />
        <TriptychColumn 
          index={2}
          baseDelay={baseDelay}
          title="The Chrono Vessel" 
          actionText="SECURE" 
          imageSrc="https://lh3.googleusercontent.com/aida/AP1WRLuP-RyPOImPmTqSgkhovl1kMqaHVoFq7d8L4c51y_0eXMDfEAX-n0moqM5jfXFe-mWE5LQHHuX8dRqus_2XIoWALz3MuVjacfRGLoxeJymAPeByIR-Jpd2Zme2flYzUWAgqEHfKX4TFBFf5jlPIGvGtolYHhWXvzm-ZOUy-g-vrYBfK6PEw6LM965moTYs5NIVlE3uN3jNewL95ihtQnIRVUsWxlCxjQlT3Efo7AYnLjHFK0rSTXrneuJ0" 
        />
      </motion.div>
    </section>
  );
}
