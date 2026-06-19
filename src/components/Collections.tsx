import React, { useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { ArrowRight } from 'lucide-react';

interface CollectionProps {
  number: string;
  title: string;
  description: string;
  imageSrc: string;
  reverse?: boolean;
}

function CollectionSection({ number, title, description, imageSrc, reverse = false }: CollectionProps) {
  const containerRef = useRef<HTMLAnchorElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <a 
      id={title.toLowerCase().replace(/ /g, '-')}
      href={`#${title.toLowerCase().replace(/ /g, '-')}`}
      ref={containerRef} 
      className={cn("group block min-h-screen relative border-b border-divider overflow-hidden bg-cream cursor-pointer")}
    >
      <div className={cn("flex flex-col h-full", reverse ? "lg:flex-row-reverse" : "lg:flex-row")}>
        <div className="w-full lg:w-1/2 h-[60vh] lg:h-screen overflow-hidden">
          <motion.img
            style={{ y: y1 }}
            alt={title}
            src={imageSrc}
            className="w-full h-full object-cover transform-gpu group-hover:scale-[1.03] transition-transform duration-[1.5s] ease-[0.16,1,0.3,1]"
          />
        </div>
        <div className="w-full lg:w-1/2 p-10 lg:p-20 flex flex-col justify-center bg-cream">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={cn("max-w-md relative z-10", reverse ? "lg:ml-auto" : "")}
          >
            <span className="font-label-caps text-xs tracking-[0.3em] text-sage mb-6 block">
              {number} / COLLECTION
            </span>
            <h2 className="font-headline-lg text-4xl lg:text-5xl uppercase mb-8 text-espresso">{title}</h2>
            <p className="font-body-lg text-espresso/70 mb-12 leading-relaxed">
              {description}
            </p>
            <div 
              className="inline-flex items-center gap-4 font-label-caps text-xs tracking-[0.2em] border-b border-espresso pb-2 transition-all duration-300" 
            >
              EXPLORE COLLECTION <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Luxury Animated Overlay */}
      <div className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700 ease-[0.16,1,0.3,1] bg-espresso/40 backdrop-blur-sm flex items-center justify-center">
        <div className="translate-y-8 group-hover:translate-y-0 transition-transform duration-700 ease-[0.16,1,0.3,1] flex items-center gap-6">
          <span className="font-headline-md text-4xl text-ivory tracking-widest uppercase">VIEW COLLECTION</span>
          <ArrowRight className="w-8 h-8 text-ivory" />
        </div>
      </div>
    </a>
  );
}

export default function Collections() {
  return (
    <div id="collections">
      <CollectionSection 
        number="01"
        title="The Architectural Chain"
        description="Unbroken Momentum. Lines that carry weight without demanding noise. Formed to align with the frame of men who move with intent."
        imageSrc="https://lh3.googleusercontent.com/aida/AP1WRLvJVbN8JgvB_BVPwJNIYqdSpPCYuGAtvAQ6_zTGcKoWofolNOOXmZgsPkZMxTEEUbocFX3J6xm2XY9NI1LvheipvL2FEMZWRmMkzYYFHWY__wd7h0ME0XsyFWHw_KvZs1K4z3Lv9LLXLKrOCEyi7khJ9eDGCZ9Hy_qhe1y_KHdiWkhFprUTgRZNw7FdYTiYC7MDIxICdmZSSdyUCXKKMfa4P4cfQJ2uwjGmTZNHpUSLggEPRkw98bagLAY"
      />
      <CollectionSection 
        number="02"
        title="The Legacy Ring"
        description="The Compact Axis. A singular, heavy band holding a core of Soft Sage stone. A private compass built into raw geometry."
        reverse
        imageSrc="https://lh3.googleusercontent.com/aida/AP1WRLvZFscIqXYbTJZ6LlHmcDzhwM5I6uyPOjfkNUfiFy1pF36DroCdqlTA8Aci63gSxh_VTIJRNbzHq0Tyms5G2gn7tjwUZOJ1yjJDv98OCkVRGm_ngIIE1rffP65YATctxAo5RZ31918A1Ohv_lZcF7Jn-UI8pSqjoskMynNut7zIbmBzxT6XpmhdGAlh-_Ug79Ez-OlDGYsjyNYRkIMO_zCyJ9xs8eaY40zhbQlCL5uDXPADt93R1-iBIKM"
      />
      <CollectionSection 
        number="03"
        title="The Chrono Vessel"
        description="Calibrating Duration. A clean watch face stripped of generic noise. A quiet reminder that your hours belong entirely to your own build."
        imageSrc="https://lh3.googleusercontent.com/aida/AP1WRLuP-RyPOImPmTqSgkhovl1kMqaHVoFq7d8L4c51y_0eXMDfEAX-n0moqM5jfXFe-mWE5LQHHuX8dRqus_2XIoWALz3MuVjacfRGLoxeJymAPeByIR-Jpd2Zme2flYzUWAgqEHfKX4TFBFf5jlPIGvGtolYHhWXvzm-ZOUy-g-vrYBfK6PEw6LM965moTYs5NIVlE3uN3jNewL95ihtQnIRVUsWxlCxjQlT3Efo7AYnLjHFK0rSTXrneuJ0"
      />
      <CollectionSection 
        number="04"
        title="The Signature Bracelet"
        description="Engineered for the wrist. A fusion of architectural silver and textured elements that transition seamlessly from the board meeting to the night's final hour."
        reverse
        imageSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuB8LCSAm7Ozkad6on_a-ryFKfdegh-N4BUEchFmRzkF8opPt94X6xpZsKt0GfvqYdavFTkW1eyv1L4KNIWJiqeogetoFHPWjMJhNrSQmzsjKjWb8C6PH4AhLKvGx9lmiWdWqOI4fXcBBmrq6dIzUxti_PJx4WbtHZ9Q9mQxPxyvDdNdpO7MgTJS4lk-fiWwrrMJSpSh_FkCFKUAIMsWWRaUHk8J32cZ2l4m5c_1ZZxF7t7rhuo4RPkP1H-YaWHIsbatOtjKMKGxAUQ"
      />
      <CollectionSection 
        number="05"
        title="The Sovereign Earring"
        description="Symmetry in small things. A sharp, definitive statement for the modern man. Minimalist in form, massive in impact."
        imageSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuAuabjlWhiS2mTSjVZOzqj12Vx6YZhsGFRIWfzv1x8fmaqq3GNlAZJR-PfFvyfUmwUsK4EplEFqU62ezMJ-SDI8FG1bt11DCjR-oVIG_pDM7jyuSOcWjLWOIxtYZ6hTZBa9SXY_U2jOOR20jF2e_4nENnZCOfvtWYGJvUwtRI9z5gPhZTYlyiii__17IYzyLZofTWin2SFztdeujPY0UuH2vBSgUUdHMWFIVLEaHyLT5vzbQuQJwAviLohAt2uu6A1G3pdtZupjQ0U"
      />
      <CollectionSection 
        number="06"
        title="The Crown Collection"
        description="The finish line of the collection. A bespoke tool for the discerning leader, balancing heritage craftsmanship with absolute utility."
        reverse
        imageSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuBnsnslkqHeT5H4pdoYARoEpinWLC-cn2SIMwZa_N22-uq8dlWT8pLP0lN6p_ns9kBwx7r4l5h2g357vwpphk7PcOw-F0EAbvGcN6V_TaDgeGnSsc90kdBlVq7c7tgOz_r5RZb3mNn4cONsuHG7nmWZVWSJyX0Te-7MqYWSvrjLX6cBTzlQSFSsoUdt9RY3jrlc67BZVtnOY6mHbv1n7EWh7N45Ov2273CJKlqYtYFsnb14rq8_7ccv7sOtQ_1R1w-Gh168LwKkiVY"
      />
    </div>
  );
}
