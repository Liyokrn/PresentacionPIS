import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Slide0 from './Slide0';
import Slide1 from './Slide1';
import Slide2 from './Slide2';
import Slide3 from './Slide3';
import Slide4 from './Slide4';
import Slide5 from './Slide5';

const MainContainer = () => {
  const containerRef = useRef(null);
  
  // Custom scroll handling using wheel event to scroll horizontally
  useEffect(() => {
    const handleWheel = (e) => {
      if (containerRef.current) {
        containerRef.current.scrollLeft += e.deltaY;
      }
    };
    
    const container = containerRef.current;
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: false });
    }
    
    return () => {
      if (container) {
        container.removeEventListener('wheel', handleWheel);
      }
    };
  }, []);

  const scrollToSlide = (index) => {
    if (containerRef.current) {
      const slideWidth = window.innerWidth;
      containerRef.current.scrollTo({
        left: slideWidth * index,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div 
      ref={containerRef}
      className="h-screen w-screen overflow-x-auto overflow-y-hidden bg-void relative flex"
      style={{ scrollBehavior: 'smooth' }}
    >
      {/* 600vw container for all 6 slides */}
      <motion.div 
        className="flex w-[600vw] h-full"
      >
        {/* Slide 0 occupies 100vw */}
        <section className="w-[100vw] h-full flex-shrink-0 relative">
          <Slide0 onStart={() => scrollToSlide(1)} />
        </section>

        {/* Slide 1 occupies 100vw */}
        <section className="w-[100vw] h-full flex-shrink-0 relative border-l border-cyan/20">
          <Slide1 />
        </section>

        {/* Slide 2 occupies 100vw */}
        <section className="w-[100vw] h-full flex-shrink-0 relative border-l border-cyan/20">
          <Slide2 />
        </section>

        {/* Slide 3 occupies 100vw */}
        <section className="w-[100vw] h-full flex-shrink-0 relative border-l border-cyan/20">
          <Slide3 />
        </section>

        {/* Slide 4 occupies 100vw */}
        <section className="w-[100vw] h-full flex-shrink-0 relative border-l border-cyan/20">
          <Slide4 />
        </section>

        {/* Slide 5 occupies 100vw */}
        <section className="w-[100vw] h-full flex-shrink-0 relative border-l border-cyan/20">
          <Slide5 />
        </section>
      </motion.div>
    </div>
  );
};

export default MainContainer;
