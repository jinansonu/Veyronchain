import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

const collections = [
  { id: 'chains', title: 'Chains', desc: 'The Architectural Chain. Solid links, engineered balance.', img: 'https://lh3.googleusercontent.com/aida/AP1WRLvJVbN8JgvB_BVPwJNIYqdSpPCYuGAtvAQ6_zTGcKoWofolNOOXmZgsPkZMxTEEUbocFX3J6xm2XY9NI1LvheipvL2FEMZWRmMkzYYFHWY__wd7h0ME0XsyFWHw_KvZs1K4z3Lv9LLXLKrOCEyi7khJ9eDGCZ9Hy_qhe1y_KHdiWkhFprUTgRZNw7FdYTiYC7MDIxICdmZSSdyUCXKKMfa4P4cfQJ2uwjGmTZNHpUSLggEPRkw98bagLAY' },
  { id: 'rings', title: 'Rings', desc: 'The Legacy Ring. A singular, heavy band holding a core of Soft Sage stone.', img: 'https://lh3.googleusercontent.com/aida/AP1WRLvZFscIqXYbTJZ6LlHmcDzhwM5I6uyPOjfkNUfiFy1pF36DroCdqlTA8Aci63gSxh_VTIJRNbzHq0Tyms5G2gn7tjwUZOJ1yjJDv98OCkVRGm_ngIIE1rffP65YATctxAo5RZ31918A1Ohv_lZcF7Jn-UI8pSqjoskMynNut7zIbmBzxT6XpmhdGAlh-_Ug79Ez-OlDGYsjyNYRkIMO_zCyJ9xs8eaY40zhbQlCL5uDXPADt93R1-iBIKM' },
  { id: 'bracelets', title: 'Bracelets', desc: 'The Signature Bracelet. Engineered for the wrist.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8LCSAm7Ozkad6on_a-ryFKfdegh-N4BUEchFmRzkF8opPt94X6xpZsKt0GfvqYdavFTkW1eyv1L4KNIWJiqeogetoFHPWjMJhNrSQmzsjKjWb8C6PH4AhLKvGx9lmiWdWqOI4fXcBBmrq6dIzUxti_PJx4WbtHZ9Q9mQxPxyvDdNdpO7MgTJS4lk-fiWwrrMJSpSh_FkCFKUAIMsWWRaUHk8J32cZ2l4m5c_1ZZxF7t7rhuo4RPkP1H-YaWHIsbatOtjKMKGxAUQ' },
  { id: 'earrings', title: 'Earrings', desc: 'The Sovereign Earring. Symmetry in small things. Minimalist in form, massive in impact.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuabjlWhiS2mTSjVZOzqj12Vx6YZhsGFRIWfzv1x8fmaqq3GNlAZJR-PfFvyfUmwUsK4EplEFqU62ezMJ-SDI8FG1bt11DCjR-oVIG_pDM7jyuSOcWjLWOIxtYZ6hTZBa9SXY_U2jOOR20jF2e_4nENnZCOfvtWYGJvUwtRI9z5gPhZTYlyiii__17IYzyLZofTWin2SFztdeujPY0UuH2vBSgUUdHMWFIVLEaHyLT5vzbQuQJwAviLohAt2uu6A1G3pdtZupjQ0U' },
  { id: 'watches', title: 'Watches', desc: 'The Chrono Vessel. Calibrating Duration.', img: 'https://lh3.googleusercontent.com/aida/AP1WRLuP-RyPOImPmTqSgkhovl1kMqaHVoFq7d8L4c51y_0eXMDfEAX-n0moqM5jfXFe-mWE5LQHHuX8dRqus_2XIoWALz3MuVjacfRGLoxeJymAPeByIR-Jpd2Zme2flYzUWAgqEHfKX4TFBFf5jlPIGvGtolYHhWXvzm-ZOUy-g-vrYBfK6PEw6LM965moTYs5NIVlE3uN3jNewL95ihtQnIRVUsWxlCxjQlT3Efo7AYnLjHFK0rSTXrneuJ0' },
  { id: 'teeth clips', title: 'Teeth Clips', desc: 'The Crown Collection. A bespoke tool for the discerning leader.', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnsnslkqHeT5H4pdoYARoEpinWLC-cn2SIMwZa_N22-uq8dlWT8pLP0lN6p_ns9kBwx7r4l5h2g357vwpphk7PcOw-F0EAbvGcN6V_TaDgeGnSsc90kdBlVq7c7tgOz_r5RZb3mNn4cONsuHG7nmWZVWSJyX0Te-7MqYWSvrjLX6cBTzlQSFSsoUdt9RY3jrlc67BZVtnOY6mHbv1n7EWh7N45Ov2273CJKlqYtYFsnb14rq8_7ccv7sOtQ_1R1w-Gh168LwKkiVY' },
];

export default function CollectionsHub() {
  return (
    <div className="pt-32 pb-24 px-10 md:px-20 max-w-[2000px] mx-auto bg-cream">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mb-20 text-center"
      >
        <span className="font-label-caps text-xs tracking-[0.3em] text-sage mb-6 block">EXPLORE THE VAULT</span>
        <h1 className="font-headline-lg text-5xl md:text-7xl uppercase text-espresso">Collections</h1>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
        {collections.map((item, i) => (
          <Link 
            key={item.id} 
            to={`/collections/${item.id}`}
            className="group block relative overflow-hidden bg-white aspect-[4/5] cursor-pointer"
          >
            <div className="absolute inset-0 overflow-hidden">
              <motion.img 
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                src={item.img} 
                alt={item.title} 
                className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" 
              />
            </div>
            
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-700" />
            
            <div className="absolute inset-0 p-10 flex flex-col justify-end">
              <motion.div 
                initial={{ y: 20, opacity: 0.8 }}
                whileHover={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="transform-gpu relative z-10"
              >
                <h3 className="font-headline-md text-3xl md:text-4xl uppercase text-ivory mb-4">{item.title}</h3>
                <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 group-hover:mb-6 transition-all duration-500 overflow-hidden">
                  <p className="font-body-md text-ivory/80 leading-relaxed max-w-sm">{item.desc}</p>
                </div>
                <div className="flex items-center gap-4 text-ivory font-label-caps text-xs tracking-[0.2em] transform-gpu">
                  <span className="relative overflow-hidden">
                    EXPLORE
                    <span className="absolute bottom-0 left-0 w-full h-[1px] bg-ivory origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-100 ease-out"></span>
                  </span>
                  <ArrowRight className="w-4 h-4 translate-x-0 group-hover:translate-x-2 transition-transform duration-500" />
                </div>
              </motion.div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
