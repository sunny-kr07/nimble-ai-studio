import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { SolutionsSection } from '../components/SolutionsSection';
import { ProductsSection } from '../components/ProductsSection';
import { ApproachSection } from '../components/ApproachSection';
import { WhyNimbleSection } from '../components/WhyNimbleSection';
import { InsightsSection } from '../components/InsightsSection';
import { ContactSection } from '../components/ContactSection';
import { scrollToSectionId } from '../utils/scroll';

export const HomePage: React.FC = () => {
  const location = useLocation();
  const state = location.state as { scrollTo?: string; preselectedArea?: string } | null;

  const scrollToSection = (id: string) => {
    scrollToSectionId(id);
  };

  useEffect(() => {
    document.title = 'Nimble AI Studio — Building Intelligence. Creating Possibilities.';
    document.documentElement.classList.add('snap-home');
    return () => {
      document.documentElement.classList.remove('snap-home');
    };
  }, []);

  useEffect(() => {
    if (state?.scrollTo) {
      const target = state.scrollTo;
      let timer: ReturnType<typeof setTimeout>;
      const raf = requestAnimationFrame(() => {
        timer = setTimeout(() => {
          scrollToSection(target);
          window.history.replaceState({}, '');
        }, 120);
      });
      return () => {
        cancelAnimationFrame(raf);
        if (timer) clearTimeout(timer);
      };
    }
  }, [state?.scrollTo]);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
    >
      <HeroSection onNavigateSection={scrollToSection} />
      <AboutSection />
      <SolutionsSection onNavigateSection={scrollToSection} />
      <ProductsSection />
      <ApproachSection />
      <WhyNimbleSection />
      <InsightsSection />
      <ContactSection preselectedArea={state?.preselectedArea} />
    </motion.main>
  );
};
