import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

export default function IntroOverlay() {
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window !== 'undefined') {
      return sessionStorage.getItem('hasSeenIntro') !== 'true';
    }
    return true;
  });
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    sessionStorage.setItem('hasSeenIntro', 'true');

    if (!containerRef.current || !contentRef.current) return;

    // Timeline setup
    // Timeline stages:
    // 0.0s -> 0.2s: Opacity 0
    // 0.2s -> 0.8s: Fade in and scale 95% -> 100%
    // 0.8s -> 1.8s: Hold still
    // 1.8s -> 2.5s: Fade out and scale 100% -> 102%
    // 2.5s -> 3.0s: Container fades out, homepage underneath becomes visible

    const tl = gsap.timeline({
      onComplete: () => {
        setIsVisible(false);
      }
    });

    // Initial state: Cream background visible, logo/wordmark opacity=0, scale=95%
    gsap.set(contentRef.current, { opacity: 0, scale: 0.95 });

    // Stage 1: 0.0s (Handled by initial state)

    // Stage 2: 0.2s -> 0.8s (duration 0.6s)
    tl.to(contentRef.current, {
      opacity: 1,
      scale: 1,
      duration: 0.6,
      ease: 'power3.out',
      delay: 0.2
    });

    // Stage 3: 0.8s -> 1.8s (Hold still for 1.0s)
    // Stage 4: 1.8s -> 2.5s (Fade out duration 0.7s)
    tl.to(contentRef.current, {
      opacity: 0,
      scale: 1.02,
      duration: 0.7,
      ease: 'none',
      delay: 1.0
    });

    // At 2.3s -> 3.0s Homepage appearance begins, overlay completely fades out
    // Since Stage 4 ends at 2.5s, we overlap the container fade out.
    // Container fade starts at 2.3s
    tl.to(containerRef.current, {
      opacity: 0,
      duration: 0.7,
      ease: 'power2.inOut'
    }, 2.3);

    return () => {
      tl.kill();
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center pointer-events-none overflow-hidden bg-cream"
    >
      <div ref={contentRef} className="flex flex-col items-center">
        <img
          alt="VC Monogram"
          className="w-[120px] md:w-[150px] lg:w-[180px] h-auto object-contain"
          src="/vc-logo.png"
        />

        <div
          className="mt-[18px] lg:mt-[24px] font-display font-medium tracking-[0.25em] text-[#3B2E2A]"
          style={{
            fontSize: 'var(--wordmark-size)',
          }}
        >
          VEYRONCHAIN
        </div>
      </div>
      <style>{`
        :root {
          --wordmark-size: 16px;
        }
        @media (min-width: 768px) {
          :root {
            --wordmark-size: 20px;
          }
        }
        @media (min-width: 1024px) {
          :root {
            --wordmark-size: 22px;
          }
        }
      `}</style>
    </div>
  );
}
