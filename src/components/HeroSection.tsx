import { motion } from 'framer-motion';
import { Play, ArrowRight, Star } from 'lucide-react';
import { MusicBackground } from './MusicBackground';
import { WaveText } from './WaveText';
import { useIsMobile } from './ThreeBackground';

export const HeroSection = () => {
  const isMobile = useIsMobile();
  return (
    <section
      className="relative min-h-[70vh] lg:min-h-[75vh] flex items-center justify-center py-16 lg:py-20 px-4 md:px-8 mt-20 overflow-hidden"
      aria-label="Hero - Professional Lyric Video Production Services"
      itemScope
      itemType="https://schema.org/Service"
    >
      {/* 3D Music Background */}
      <MusicBackground />

      {/* Gradient overlay - Reduced opacity to show 3D background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background/80 z-0" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="text-center max-w-5xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 backdrop-blur-sm border border-border mb-6"
          >
            <div className="flex -space-x-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={12} className="text-primary" fill="currentColor" />
              ))}
            </div>
            <span className="text-sm text-foreground font-medium">
              Trusted by 200+ Artists Worldwide
            </span>
          </motion.div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-[1.05] mb-4">
            <span className="block">Transform Your <span className="text-primary">Music</span></span>
            <span className="relative inline-block">
              <span className="text-foreground">Into </span>
              {isMobile ? (
                <span className="inline-block text-primary font-bold">Visual Stories</span>
              ) : (
                <WaveText text="Visual Stories" className="inline-block text-primary font-bold" />
              )}
              {/* Underline accent - only on desktop */}
              {!isMobile && (
                <motion.svg
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
                  className="absolute -bottom-2 left-0 w-full h-4"
                  viewBox="0 0 300 12"
                  fill="none"
                >
                  <motion.path
                    d="M2 8 Q75 2 150 8 T298 6"
                    stroke="hsl(var(--primary))"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
                  />
                </motion.svg>
              )}
            </span>
          </h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto mb-6 leading-relaxed"
          >
            Professional lyric video production that captivates audiences
            and elevates your music to new heights. From concept to final cut.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#contact"
              className="group px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-xl hover:bg-primary/90 transition-all duration-300 hover:scale-105 flex items-center gap-2 box-glow-sm"
            >
              Start Your Project
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#work"
              className="group px-8 py-4 bg-secondary/80 backdrop-blur-sm text-foreground font-semibold rounded-xl border border-border hover:bg-muted hover:border-primary/30 transition-all duration-300 flex items-center gap-2"
            >
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                <Play size={14} fill="currentColor" className="text-primary ml-0.5" />
              </div>
              View Portfolio
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-8 grid grid-cols-3 gap-4 max-w-3xl mx-auto"
          >
            {[
              { value: '350+', label: 'Videos Created', suffix: '' },
              { value: '98%', label: 'Client Satisfaction', suffix: '' },
              { value: '48h', label: 'Avg. Delivery', suffix: '' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="text-center relative"
              >
                {/* Connector line */}
                {index < 2 && (
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-px h-12 bg-border hidden md:block" />
                )}
                <div className="text-4xl md:text-5xl font-display font-bold text-foreground">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground mt-2 uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator - only on desktop */}
      {!isMobile && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2">
            <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="w-1.5 h-1.5 rounded-full bg-primary"
              />
            </div>
          </div>
        </motion.div>
      )}
    </section>
  );
};
