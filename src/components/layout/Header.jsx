// src/components/layout/Header.jsx
import { useRef, useEffect } from "react";
import { Navigation } from "lucide-react";
import logo from "../../assets/logo.jpg"

const Header = () => {
  const headerRef = useRef(null);
  const titleRef = useRef(null);
  
  useEffect(() => {
    // GSAP animation for header
    if (typeof window !== 'undefined' && window.gsap) {
      const tl = window.gsap.timeline();
      
      tl.fromTo(headerRef.current, 
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" }
      )
      .fromTo(titleRef.current.children,
        { y: 30, opacity: 0, scale: 0.8 },
        { y: 0, opacity: 1, scale: 1, duration: 0.8, stagger: 0.2, ease: "back.out(1.7)" },
        "-=0.8"
      );

      // Floating animation for the icon
      window.gsap.to(headerRef.current.querySelector('svg'), {
        y: -5,
        duration: 2,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1
      });

      // Parallax effect on scroll
      if (window.ScrollTrigger) {
        window.gsap.to(headerRef.current, {
          yPercent: -50,
          ease: "none",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true
          }
        });
      }
    }
  }, []);

  return (
    <header 
      ref={headerRef}
      className="relative bg-gradient-to-r from-gray-900 via-cyan-900 to-gray-900 text-white p-4 overflow-hidden"
    >
      <div className="inset-0 bg-black/10"></div>
      <div className="inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12"></div>
      <div className="z-10" ref={titleRef}>
        <div className="flex items-center mb-3">
          <div className="w-[55px]">
            <img src={logo} alt="" className="rounded-full h-[50px] w-[50px]"/>
          </div>
          <h3 className="text-xl font-bold tracking-tight">IntelliSignal</h3>
        </div>
        <p className="text-sm opacity-90 font-light text-[18px]">
          AI-Powered Traffic Light Optimization System
        </p>
      </div>
    </header>
  );
};

export default Header;