import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';

const pricingPlans = [
  {
    name: 'Short Clip',
    price: '$40',
    description: "A 15-30 second video of your song's catchiest part.",
    features: [
      '4K vertical video',
      'For Reels, TikTok and Shorts',
      'Text animations',
      '1 revision',
    ],
    popular: false,
  },
  {
    name: 'Full Lyric Video',
    price: '$100',
    description: 'Your whole song, with smooth lyric animations.',
    features: [
      '4K video',
      'Smooth text animations',
      'Custom image or video backgrounds',
      '1 revision',
      'Usually ready in 48-72 hours',
    ],
    popular: false,
  },
  {
    name: 'Bundle',
    price: '$150',
    description: 'Everything you need for release week.',
    features: [
      'Full lyric video',
      '2 short clips',
      '4K, 1 revision each',
    ],
    popular: true,
  },
  {
    name: 'Animated Music Video',
    price: '$200',
    description: "A fully animated video that brings your song's story to life.",
    features: [
      '4K animation',
      'Custom backgrounds',
      '1 revision',
      'Delivery time confirmed per project',
    ],
    popular: false,
  },
];

import { useRef, useState } from 'react';

const SpotlightCard = ({ children, className = "", spotlightColor = "rgba(124, 58, 237, 0.15)" }) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseEnter = () => {
    setOpacity(1);
  };

  const handleMouseLeave = () => {
    setOpacity(0);
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden rounded-xl border border-white/10 bg-card/40 backdrop-blur-md transition-all duration-300 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 40%)`,
        }}
      />
      <div className="relative h-full flex flex-col">{children}</div>
    </div>
  );
};

export const PricingSection = () => {
  return (
    <section id="pricing" className="section-padding relative overflow-hidden">
      {/* Ambient Background for Section */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-widest px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
            Invest In Your Art
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mt-6 mb-4">
            Simple, Transparent <span className="text-primary">Pricing</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-base">
            Choose the package that fits your project.
            All plans include direct communication and satisfaction guarantee.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto perspective-1000">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="h-full relative"
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20">
                  <span className="bg-primary text-primary-foreground text-[11px] font-bold px-3.5 py-1 rounded-full shadow-lg flex items-center gap-1 tracking-wide whitespace-nowrap">
                    <Star size={11} fill="currentColor" /> POPULAR
                  </span>
                </div>
              )}

              <SpotlightCard
                className={`h-full p-6 md:p-8 group ${plan.popular ? 'border-primary/50 shadow-2xl shadow-primary/10 z-10' : 'hover:border-primary/30'}`}
                spotlightColor={plan.popular ? "rgba(124, 58, 237, 0.25)" : "rgba(255, 255, 255, 0.1)"}
              >
                {/* Popular Top Glow Line */}
                {plan.popular && (
                  <div className="absolute -top-6 md:-top-8 -inset-x-6 md:-inset-x-8 h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
                )}

                {/* Header */}
                <div className="mb-6 relative">
                  <h3 className="text-lg font-medium text-muted-foreground mb-3">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl md:text-5xl font-bold text-foreground tracking-tight">{plan.price}</span>
                    <span className="text-sm text-muted-foreground font-medium">/video</span>
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed min-h-[60px]">
                    {plan.description}
                  </p>
                </div>

                {/* Divider */}
                <div className="h-px w-full bg-border/50 mb-6 group-hover:bg-primary/20 transition-colors" />

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm">
                      <div className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${plan.popular ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground group-hover:text-primary transition-colors'}`}>
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span className="text-foreground/90 leading-tight">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#contact"
                  className={`block w-full py-4 rounded-xl font-bold text-center transition-all duration-300 relative overflow-hidden group/btn ${plan.popular
                    ? 'bg-primary text-white shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02]'
                    : 'bg-secondary text-foreground hover:bg-secondary/80 border border-border/50'
                    }`}
                >
                  <span className="relative z-10">Get Started</span>
                  {plan.popular && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover/btn:animate-shimmer" />
                  )}
                </a>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Custom Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16 p-8 rounded-2xl bg-card/30 backdrop-blur-sm border border-white/5 max-w-2xl mx-auto"
        >
          <h4 className="text-lg font-semibold mb-2">Need a Custom Package?</h4>
          <p className="text-muted-foreground mb-4 text-sm">
            We work with major labels and independent artists with specific requirements.
          </p>
          <a href="#contact" className="text-primary hover:text-primary/80 font-medium inline-flex items-center gap-2 hover:underline">
            Contact for custom quote <span aria-hidden="true">&rarr;</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
