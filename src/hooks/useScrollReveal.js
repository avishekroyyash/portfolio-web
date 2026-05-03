import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export const useScrollReveal = (options = {}) => {
  const elementRef = useRef(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    gsap.registerPlugin(ScrollTrigger);

    const animation = gsap.fromTo(
      el,
      {
        opacity: 0,
        y: options.y || 50,
        x: options.x || 0,
        scale: options.scale || 1,
      },
      {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        duration: options.duration || 1,
        delay: options.delay || 0,
        ease: options.ease || 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: options.start || 'top 85%',
          end: options.end || 'bottom 20%',
          toggleActions: options.toggleActions || 'play none none reverse',
          // markers: true, // for debugging
        },
      }
    );

    return () => {
      if (animation.scrollTrigger) animation.scrollTrigger.kill();
      animation.kill();
    };
  }, [options]);

  return elementRef;
};
