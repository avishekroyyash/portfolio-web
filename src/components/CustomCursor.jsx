import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

const CustomCursor = () => {
  const [cursorType, setCursorType] = useState('default');
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 200 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveMouse = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleHover = (e) => {
      const target = e.target;
      if (target.closest('a') || target.closest('button')) {
        setCursorType('pointer');
      } else if (target.closest('img')) {
        setCursorType('view');
      } else {
        setCursorType('default');
      }
    };

    window.addEventListener('mousemove', moveMouse);
    window.addEventListener('mouseover', handleHover);

    return () => {
      window.removeEventListener('mousemove', moveMouse);
      window.removeEventListener('mouseover', handleHover);
    };
  }, [mouseX, mouseY]);

  const variants = {
    default: {
      height: 12,
      width: 12,
      backgroundColor: "#4a7a4a",
    },
    pointer: {
      height: 60,
      width: 60,
      backgroundColor: "transparent",
      border: "2px solid #4a7a4a",
      mixDifference: "difference"
    },
    view: {
      height: 100,
      width: 100,
      backgroundColor: "white",
      mixBlendMode: "difference"
    }
  };

  return (
    <motion.div
      className="fixed top-0 left-0 rounded-full z-[9999] pointer-events-none flex items-center justify-center overflow-hidden hidden md:flex"
      variants={variants}
      animate={cursorType}
      style={{
        x: cursorX,
        y: cursorY,
        translateX: "-50%",
        translateY: "-50%",
      }}
    >
      {cursorType === 'view' && (
        <span className="text-black text-[10px] font-bold uppercase tracking-widest">View</span>
      )}
    </motion.div>
  );
};

export default CustomCursor;
