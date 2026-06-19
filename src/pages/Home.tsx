import React, { useEffect } from 'react';
import HeroTriptych from '../components/HeroTriptych';
import Manifesto from '../components/Manifesto';
import Collections from '../components/Collections';
import VeyronCode from '../components/VeyronCode';
import Journal from '../components/Journal';
import { useLocation } from 'react-router-dom';

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      setTimeout(() => {
        const el = document.getElementById(location.hash.slice(1));
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 500);
    }
  }, [location]);

  return (
    <>
      <HeroTriptych />
      <Manifesto />
      <Collections />
      <VeyronCode />
      <Journal />
    </>
  );
}
