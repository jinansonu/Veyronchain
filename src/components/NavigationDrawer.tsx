import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronRight, ChevronLeft } from 'lucide-react';
import { cn } from '../lib/utils';
import { useNavigate, useLocation } from 'react-router-dom';

export default function NavigationDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleOpenCollections = () => {
      navigate('/collections');
      setIsOpen(false);
    };
    window.addEventListener('open-collections-drawer', handleOpenCollections);
    return () => window.removeEventListener('open-collections-drawer', handleOpenCollections);
  }, [navigate]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  const toggleDrawer = () => {
    setIsOpen(!isOpen);
    if (isOpen) {
      setActiveSubmenu(null);
    }
  };

  const closeDrawer = () => {
    setIsOpen(false);
    setTimeout(() => setActiveSubmenu(null), 500); // Wait for transition
  };

  const handleScrollTo = (id: string) => {
    closeDrawer();
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
    } else {
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 500);
    }
  };

  const navigateTo = (path: string) => {
    closeDrawer();
    navigate(path);
  };

  const collections = [
    { title: 'CHAINS', img: 'https://lh3.googleusercontent.com/aida/AP1WRLvJVbN8JgvB_BVPwJNIYqdSpPCYuGAtvAQ6_zTGcKoWofolNOOXmZgsPkZMxTEEUbocFX3J6xm2XY9NI1LvheipvL2FEMZWRmMkzYYFHWY__wd7h0ME0XsyFWHw_KvZs1K4z3Lv9LLXLKrOCEyi7khJ9eDGCZ9Hy_qhe1y_KHdiWkhFprUTgRZNw7FdYTiYC7MDIxICdmZSSdyUCXKKMfa4P4cfQJ2uwjGmTZNHpUSLggEPRkw98bagLAY', id: 'the-architectural-chain' },
    { title: 'RINGS', img: 'https://lh3.googleusercontent.com/aida/AP1WRLvZFscIqXYbTJZ6LlHmcDzhwM5I6uyPOjfkNUfiFy1pF36DroCdqlTA8Aci63gSxh_VTIJRNbzHq0Tyms5G2gn7tjwUZOJ1yjJDv98OCkVRGm_ngIIE1rffP65YATctxAo5RZ31918A1Ohv_lZcF7Jn-UI8pSqjoskMynNut7zIbmBzxT6XpmhdGAlh-_Ug79Ez-OlDGYsjyNYRkIMO_zCyJ9xs8eaY40zhbQlCL5uDXPADt93R1-iBIKM', id: 'the-legacy-ring' },
    { title: 'BRACELETS', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8LCSAm7Ozkad6on_a-ryFKfdegh-N4BUEchFmRzkF8opPt94X6xpZsKt0GfvqYdavFTkW1eyv1L4KNIWJiqeogetoFHPWjMJhNrSQmzsjKjWb8C6PH4AhLKvGx9lmiWdWqOI4fXcBBmrq6dIzUxti_PJx4WbtHZ9Q9mQxPxyvDdNdpO7MgTJS4lk-fiWwrrMJSpSh_FkCFKUAIMsWWRaUHk8J32cZ2l4m5c_1ZZxF7t7rhuo4RPkP1H-YaWHIsbatOtjKMKGxAUQ', id: 'the-signature-bracelet' },
    { title: 'WATCHES', img: 'https://lh3.googleusercontent.com/aida/AP1WRLuP-RyPOImPmTqSgkhovl1kMqaHVoFq7d8L4c51y_0eXMDfEAX-n0moqM5jfXFe-mWE5LQHHuX8dRqus_2XIoWALz3MuVjacfRGLoxeJymAPeByIR-Jpd2Zme2flYzUWAgqEHfKX4TFBFf5jlPIGvGtolYHhWXvzm-ZOUy-g-vrYBfK6PEw6LM965moTYs5NIVlE3uN3jNewL95ihtQnIRVUsWxlCxjQlT3Efo7AYnLjHFK0rSTXrneuJ0', id: 'the-chrono-vessel' },
    { title: 'EARRINGS', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuabjlWhiS2mTSjVZOzqj12Vx6YZhsGFRIWfzv1x8fmaqq3GNlAZJR-PfFvyfUmwUsK4EplEFqU62ezMJ-SDI8FG1bt11DCjR-oVIG_pDM7jyuSOcWjLWOIxtYZ6hTZBa9SXY_U2jOOR20jF2e_4nENnZCOfvtWYGJvUwtRI9z5gPhZTYlyiii__17IYzyLZofTWin2SFztdeujPY0UuH2vBSgUUdHMWFIVLEaHyLT5vzbQuQJwAviLohAt2uu6A1G3pdtZupjQ0U', id: 'the-sovereign-earring' },
    { title: 'CROWN COLLECTION', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnsnslkqHeT5H4pdoYARoEpinWLC-cn2SIMwZa_N22-uq8dlWT8pLP0lN6p_ns9kBwx7r4l5h2g357vwpphk7PcOw-F0EAbvGcN6V_TaDgeGnSsc90kdBlVq7c7tgOz_r5RZb3mNn4cONsuHG7nmWZVWSJyX0Te-7MqYWSvrjLX6cBTzlQSFSsoUdt9RY3jrlc67BZVtnOY6mHbv1n7EWh7N45Ov2273CJKlqYtYFsnb14rq8_7ccv7sOtQ_1R1w-Gh168LwKkiVY', id: 'the-crown-collection' }
  ];

  const drawerContent = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: '-100%' }}
          animate={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-espresso text-ivory flex flex-col pt-6 px-10 pb-10"
        >
          {/* Header of Drawer */}
          <div className="flex items-center justify-between z-10">
            <div className="flex-1">
              <AnimatePresence mode="wait">
                {activeSubmenu && (
                  <motion.button
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    onClick={() => setActiveSubmenu(null)}
                    className="flex items-center gap-2 text-xs tracking-widest uppercase hover:text-sage transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    BACK
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
            
            <span className="font-display text-2xl tracking-[0.15em] font-medium opacity-80 mix-blend-screen">
              VEYRONCHAIN
            </span>
            
            <div className="flex-1 flex justify-end">
              <button 
                onClick={closeDrawer}
                className="hover:opacity-70 transition-opacity p-2 -mr-2"
              >
                <X className="w-8 h-8" strokeWidth={1} />
              </button>
            </div>
          </div>

          {/* Menu Content */}
          <div className="flex-1 flex items-center justify-center relative overflow-hidden mt-10">
              <AnimatePresence mode="wait">
                <motion.nav
                  key="main-menu"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="flex flex-col items-center gap-10 text-center w-full"
                >
                  <MenuLink onClick={() => { closeDrawer(); navigate('/'); }}>HOME</MenuLink>
                  <MenuLink onClick={() => handleScrollTo('about')}>ABOUT VEYRONCHAIN</MenuLink>
                  <MenuLink onClick={() => handleScrollTo('journal')}>THE JOURNAL</MenuLink>
                  <button 
                    onClick={() => navigateTo('/collections')}
                    className="font-headline-lg text-4xl lg:text-5xl uppercase tracking-widest relative group flex items-center gap-4 hover:text-sage transition-colors"
                  >
                    COLLECTIONS
                  </button>
                  <MenuLink onClick={closeDrawer}>CONTACT</MenuLink>
                  <MenuLink onClick={() => navigateTo('/admin')}>ACCOUNT</MenuLink>
                </motion.nav>
              </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <button 
        onClick={toggleDrawer}
        className="text-espresso hover:opacity-70 transition-opacity p-2 -ml-2"
        aria-label="Open Menu"
      >
        <Menu className="w-8 h-8" strokeWidth={1} />
      </button>

      {mounted && createPortal(drawerContent, document.body)}
    </>
  );
}

function MenuLink({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="font-headline-lg text-4xl lg:text-5xl uppercase tracking-widest relative group overflow-hidden"
    >
      <span className="relative z-10 group-hover:text-sage transition-colors duration-500">{children}</span>
      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-sage group-hover:w-full transition-all duration-500 ease-out"></span>
    </button>
  );
}

function SubmenuItem({ title, img, delay, onClick }: { title: string; img: string; delay: number; onClick: () => void }) {
  return (
    <motion.button 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      onClick={onClick}
      className="group flex flex-col md:flex-row items-center md:items-start gap-6 text-left w-full"
    >
      <div className="w-full md:w-32 h-32 overflow-hidden bg-white/5 border border-white/10 shrink-0">
        <img src={img} alt={title} className="w-full h-full object-cover transform-gpu transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100" />
      </div>
      <div className="flex flex-col flex-1 py-2 w-full text-center md:text-left">
        <h4 className="font-headline-md text-2xl uppercase tracking-wider mb-2 group-hover:text-sage transition-colors">{title}</h4>
        <div className="flex items-center justify-center md:justify-start gap-2 text-ivory/50 group-hover:text-ivory transition-colors">
          <span className="font-label-caps text-[10px] tracking-widest">EXPLORE</span>
          <ArrowIcon />
        </div>
      </div>
    </motion.button>
  );
}

function ArrowIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover:translate-x-1 transition-transform">
      <path d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path>
    </svg>
  );
}
