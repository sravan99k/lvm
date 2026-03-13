import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Heart, MessageCircle } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

const testimonials = [
  {
    id: 1,
    image: '/testimonial-1.png',
    client: 'Happy Client',
    platform: 'Instagram DM',
  },
  {
    id: 2,
    image: '/testimonial-2.png',
    client: '@beyondthegreykc',
    platform: 'Instagram DM',
  },
  {
    id: 3,
    image: '/testimonial-3.png',
    client: '@novachildd',
    platform: 'Instagram DM',
  },
  {
    id: 4,
    image: '/testimonial-4.png',
    client: 'Satisfied Artist',
    platform: 'Instagram DM',
  },
  {
    id: 5,
    image: '/testimonial-5.png',
    client: 'Repeat Customer',
    platform: 'Instagram DM',
  },
];

const TiltCard = ({ children, className }: { children: React.ReactNode, className?: string }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-7deg", "7deg"]);
  const sheenGradient = useTransform(mouseX, [-0.5, 0.5], ["linear-gradient(to right, transparent 0%, rgba(255,255,255,0) 0%, transparent 100%)", "linear-gradient(to right, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative h-full w-full transition-all duration-200 ease-out ${className}`}
    >
      {/* Dynamic Sheen/Glow */}
      <motion.div
        style={{
          background: sheenGradient,
          opacity: 0.5,
        }}
        className="absolute inset-0 z-30 pointer-events-none rounded-2xl mix-blend-overlay"
      />

      {children}
    </motion.div>
  );
};

export const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-scroll every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  const currentTestimonial = testimonials[currentIndex];

  // Floating hearts animation (decorative)
  const floatingHearts = Array.from({ length: 5 }, (_, i) => ({
    id: i,
    delay: i * 1,
    duration: 4 + i * 0.3,
    x: (Math.random() - 0.5) * 100,
  }));

  return (
    <section id="testimonials" className="section-padding bg-background relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary/3 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>

      {/* Floating Hearts Decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {floatingHearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ y: '100%', opacity: 0, x: heart.x }}
            animate={{
              y: '-100%',
              opacity: [0, 0.5, 0.5, 0],
              x: heart.x + Math.sin(heart.id) * 20,
            }}
            transition={{
              duration: heart.duration,
              delay: heart.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute left-1/2"
          >
            <Heart size={14} className="text-primary/20 fill-primary/10" />
          </motion.div>
        ))}
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-widest">
            TESTIMONIALS
          </span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold mt-2 mb-2">
            What Artists Say
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm">
            Real feedback from real artists. These are actual conversations with our clients.
          </p>
        </motion.div>

        {/* Testimonial Carousel - Compact & Smooth */}
        <div className="max-w-md mx-auto px-4">
          {/* Reduced Height Card Container - WITH PERSPECTIVE */}
          <div className="relative h-[380px] md:h-[400px] perspective-1000">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{
                  y: 30,
                  opacity: 0,
                  scale: 0.96
                }}
                animate={{
                  y: 0,
                  opacity: 1,
                  scale: 1
                }}
                exit={{
                  y: -30,
                  opacity: 0,
                  scale: 0.96
                }}
                transition={{
                  duration: 0.4,
                  ease: "easeInOut"
                }}
                className="absolute inset-0"
              >
                {/* Compact Glassmorphic TILT Card */}
                <TiltCard className="rounded-2xl bg-card/60 backdrop-blur-lg border border-primary/20 shadow-xl overflow-hidden group">

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/40 pointer-events-none z-10" />

                  {/* Screenshot Image - Compact Padding */}
                  <div className="relative h-full w-full flex items-center justify-center p-3" style={{ transform: 'translateZ(20px)' }}>
                    <img
                      src={currentTestimonial.image}
                      alt={`Testimonial from ${currentTestimonial.client}`}
                      className="max-h-full max-w-full w-auto object-contain rounded-xl shadow-lg"
                    />
                  </div>

                  {/* Compact Info Badge - FLOATING */}
                  <div className="absolute bottom-3 left-3 right-3 z-20" style={{ transform: 'translateZ(40px)' }}>
                    <div
                      className="bg-background/95 backdrop-blur-md rounded-xl p-3 border border-border flex items-center gap-2 shadow-lg hover:shadow-primary/20 transition-shadow"
                    >
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                        <MessageCircle size={16} className="text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-foreground text-xs truncate">
                          {currentTestimonial.client}
                        </div>
                        <div className="text-[10px] text-muted-foreground">
                          {currentTestimonial.platform}
                        </div>
                      </div>
                      <Heart size={16} className="text-primary fill-primary flex-shrink-0" />
                    </div>
                  </div>

                  {/* Decorative Corner Accent */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-bl-full" />
                  <div className="absolute bottom-0 left-0 w-20 h-20 bg-primary/5 rounded-tr-full" />
                </TiltCard>
              </motion.div>
            </AnimatePresence>

            {/* Subtle Background Cards for Depth */}
            <div className="absolute inset-0 -z-10">
              <div className="absolute inset-0 translate-y-4 scale-[0.97] opacity-20 bg-card/20 rounded-2xl border border-border/50 backdrop-blur-sm" />
            </div>
          </div>

          {/* Progress Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className="relative group transition-transform hover:scale-125"
              >
                <div
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${currentIndex === index
                    ? 'bg-primary w-6'
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/60'
                    }`}
                />
              </button>
            ))}
          </div>

          {/* Auto-scroll Progress Bar */}
          <div className="mt-4 hidden md:block">
            <div className="h-0.5 bg-muted/30 rounded-full overflow-hidden">
              <motion.div
                key={currentIndex}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 6, ease: 'linear' }}
                className="h-full bg-primary rounded-full"
              />
            </div>

          </div>
        </div>

        {/* Social Proof Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto"
        >
          {[
            { label: '5-Star Reviews', value: '290+' },
            { label: 'Happy Clients', value: '336+' },
            { label: 'Satisfaction Rate', value: '98%' },
            { label: 'Repeat Customers', value: '85%' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center p-2 rounded-xl bg-card/50 backdrop-blur-sm border border-border"
            >
              <div className="text-xl md:text-2xl font-display font-bold text-primary mb-0.5">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
