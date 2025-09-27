// src/components/common/AnimatedCard.jsx
import { useRef, useEffect } from "react";

const AnimatedCard = ({ children, className = "", delay = 0 }) => {
  const cardRef = useRef(null);
  
  useEffect(() => {
    if (typeof window !== 'undefined' && window.gsap && window.ScrollTrigger) {
      // Initial load animation
      window.gsap.fromTo(cardRef.current,
        { y: 40, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.8, delay, ease: "power2.out" }
      );

      // Scroll-triggered animations
      window.gsap.fromTo(cardRef.current,
        { y: 20, opacity: 0.7 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 90%",
            end: "bottom 10%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }
  }, [delay]);
  
  return (
    <div 
      ref={cardRef} 
      className={`backdrop-blur-sm border border-white/10 rounded-2xl transition-all duration-300 hover:border-white/30 hover:shadow-xl hover:shadow-cyan-500/20 hover:scale-[1.02] hover:-translate-y-1 cursor-pointer group ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
      {children}
    </div>
  );
};

export default AnimatedCard;