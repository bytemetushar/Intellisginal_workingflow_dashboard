// src/hooks/useGSAP.js
import { useEffect } from 'react';
import { GSAP_URLS } from '../utils/constants';

/**
 * Custom hook to load GSAP and ScrollTrigger dynamically
 * @param {boolean} includeScrollTrigger - Whether to include ScrollTrigger plugin
 * @returns {object} - Object containing GSAP loading state and utilities
 */
export const useGSAP = (includeScrollTrigger = true) => {
  useEffect(() => {
    // Check if GSAP is already loaded
    if (typeof window !== 'undefined' && !window.gsap) {
      const loadGSAP = async () => {
        try {
          // Load main GSAP library
          const gsapScript = document.createElement('script');
          gsapScript.src = GSAP_URLS.main;
          gsapScript.async = true;
          
          gsapScript.onload = () => {
            console.log('GSAP loaded successfully');
            
            // Load ScrollTrigger if requested
            if (includeScrollTrigger) {
              const scrollTriggerScript = document.createElement('script');
              scrollTriggerScript.src = GSAP_URLS.scrollTrigger;
              scrollTriggerScript.async = true;
              
              scrollTriggerScript.onload = () => {
                if (window.gsap && window.ScrollTrigger) {
                  window.gsap.registerPlugin(window.ScrollTrigger);
                  console.log('ScrollTrigger registered successfully');
                }
              };
              
              scrollTriggerScript.onerror = () => {
                console.warn('Failed to load ScrollTrigger');
              };
              
              document.head.appendChild(scrollTriggerScript);
            }
          };
          
          gsapScript.onerror = () => {
            console.warn('Failed to load GSAP');
          };
          
          document.head.appendChild(gsapScript);
        } catch (error) {
          console.error('Error loading GSAP:', error);
        }
      };
      
      loadGSAP();
    }
  }, [includeScrollTrigger]);

  // Utility functions
  const isGSAPLoaded = () => {
    return typeof window !== 'undefined' && window.gsap;
  };

  const isScrollTriggerLoaded = () => {
    return typeof window !== 'undefined' && window.ScrollTrigger;
  };

  // Animation presets
  const animationPresets = {
    fadeInUp: (element, options = {}) => {
      if (!isGSAPLoaded()) return;
      
      return window.gsap.fromTo(element,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out", ...options }
      );
    },
    
    fadeInScale: (element, options = {}) => {
      if (!isGSAPLoaded()) return;
      
      return window.gsap.fromTo(element,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.7)", ...options }
      );
    },
    
    slideInLeft: (element, options = {}) => {
      if (!isGSAPLoaded()) return;
      
      return window.gsap.fromTo(element,
        { x: -50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: "power2.out", ...options }
      );
    },
    
    staggerFadeIn: (elements, options = {}) => {
      if (!isGSAPLoaded()) return;
      
      return window.gsap.fromTo(elements,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: "power2.out", ...options }
      );
    }
  };

  return {
    isGSAPLoaded,
    isScrollTriggerLoaded,
    animationPresets,
    gsap: typeof window !== 'undefined' ? window.gsap : null,
    ScrollTrigger: typeof window !== 'undefined' ? window.ScrollTrigger : null
  };
};

export default useGSAP;