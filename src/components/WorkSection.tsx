import { motion } from 'framer-motion';
import { Play, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useIsMobile } from './ThreeBackground';

// Use verified working YouTube video IDs with guaranteed thumbnails
const featuredVideos = [
  {
    id: 1,
    videoId: 'M0hXnflB6EQ', // vaultboy - frozen
    startTime: 0,
    title: 'vaultboy - frozen (Official Lyric Video)',
    featured: true,
  },
  {
    id: 2,
    videoId: 'e7akasnHAwA', // Always Never - Our Funeral
    startTime: 0,
    title: 'Always Never - Our Funeral (Official Lyric Video)',
    featured: true,
  },
  {
    id: 3,
    videoId: 'Axo4Ymdts98', // Abe Parker - it is what it is
    startTime: 0,
    title: 'Abe Parker - it is what it is (Official Lyric Video)',
    featured: true,
  },
  {
    id: 4,
    videoId: '7qM8lUIcS9M', // Nessa Barrett - LOVE LOOKS PRETTY ON YOU
    startTime: 0,
    title: 'Nessa Barrett - LOVE LOOKS PRETTY ON YOU ★ (official lyric video)',
    featured: true,
  },
  {
    id: 5,
    videoId: 'c1FCt45PVbU', // miss you - ysabelle
    startTime: 0,
    title: 'miss you - ysabelle (Official Lyric Video)',
    featured: true,
  },
];

export const WorkSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);
  const [autoplayEnabled, setAutoplayEnabled] = useState(false);
  const iframeRefs = useRef<{ [key: string]: HTMLIFrameElement | null }>({});
  const isMobile = useIsMobile();

  // Track user interaction to enable autoplay
  useEffect(() => {
    const handleUserInteraction = () => {
      setHasUserInteracted(true);
      setAutoplayEnabled(true);
      // Remove listener after first interaction
      document.removeEventListener('click', handleUserInteraction);
      document.removeEventListener('keydown', handleUserInteraction);
      document.removeEventListener('touchstart', handleUserInteraction);
    };

    document.addEventListener('click', handleUserInteraction);
    document.addEventListener('keydown', handleUserInteraction);
    document.addEventListener('touchstart', handleUserInteraction);

    return () => {
      document.removeEventListener('click', handleUserInteraction);
      document.removeEventListener('keydown', handleUserInteraction);
      document.removeEventListener('touchstart', handleUserInteraction);
    };
  }, []);

  // Auto-play the current video when it changes or on initial load (after user interaction)
  useEffect(() => {
    if (autoplayEnabled) {
      const currentVideo = featuredVideos[currentIndex];
      if (currentVideo) {
        setPlayingVideoId(currentVideo.videoId);
      }
    }
  }, [currentIndex, autoplayEnabled]);

  // Handle video end and play next video
  const handleVideoEnd = () => {
    setPlayingVideoId(null);
    setCurrentIndex((prev) => (prev + 1) % featuredVideos.length);
  };

  // Handle video play
  const handleVideoPlay = (videoId: string) => {
    setPlayingVideoId(videoId);
    const videoIndex = featuredVideos.findIndex(v => v.videoId === videoId);
    if (videoIndex !== -1) {
      setCurrentIndex(videoIndex);
    }
  };

  // Get current video ID for comparison
  const currentVideoId = featuredVideos[currentIndex]?.id;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % featuredVideos.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + featuredVideos.length) % featuredVideos.length);
  };

  const getSlideStyles = (index: number) => {
    if (index === currentIndex) return "z-20 scale-100 opacity-100 translate-x-0";
    if (index === (currentIndex - 1 + featuredVideos.length) % featuredVideos.length) return "z-10 scale-85 opacity-40 -translate-x-1/2 md:-translate-x-[60%] rotate-y-12";
    if (index === (currentIndex + 1) % featuredVideos.length) return "z-10 scale-85 opacity-40 translate-x-1/2 md:translate-x-[60%] -rotate-y-12";
    return "hidden"; // Hide others
  };

  // Determine which 3 indices are visible
  const visibleIndices = [
    (currentIndex - 1 + featuredVideos.length) % featuredVideos.length,
    currentIndex,
    (currentIndex + 1) % featuredVideos.length
  ];

  return (
    <section
      id="work"
      className="py-12 md:py-20 bg-card relative overflow-hidden"
      aria-label="Portfolio - Featured Lyric Videos"
      itemScope
      itemType="https://schema.org/CreativeWork"
    >
      {/* Background texture */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--violet)_0%,_transparent_70%)] blur-[100px] opacity-20" />
      </div>

      <div className="container-custom relative z-10 w-full">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-4"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-widest">
            PORTFOLIO
          </span>
          <h2 className="text-3xl md:text-5xl font-display font-bold mt-2 mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60">Works</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base">
            Immersive lyric videos that bring music to life. Explore our curated selection.
          </p>
        </motion.div>

        {/* 3D Coverflow Container */}
        <div className="relative w-full px-12 md:px-24 h-[400px] md:h-[500px] flex items-center justify-center perspective-1000 max-w-7xl mx-auto">

          {/* Slides */}
          {featuredVideos.map((video, index) => {
            // Only render visible slides for performance
            if (!visibleIndices.includes(index)) return null;

            const isCurrent = index === currentIndex;
            const isPrev = index === (currentIndex - 1 + featuredVideos.length) % featuredVideos.length;
            const isNext = index === (currentIndex + 1) % featuredVideos.length;

            let xOffset = 0;
            let scale = 0.8;
            let opacity = 0.5;
            let rotateY = 0;
            let zIndex = 0;

            if (isCurrent) {
              xOffset = 0;
              scale = 1;
              opacity = 1;
              rotateY = 0;
              zIndex = 50;
            } else if (isPrev) {
              xOffset = -55; // Percent (tighter)
              scale = 0.75;
              opacity = 0.4;
              rotateY = 25;
              zIndex = 10;
            } else if (isNext) {
              xOffset = 55; // Percent (tighter)
              scale = 0.75;
              opacity = 0.4;
              rotateY = -25;
              zIndex = 10;
            }

            return (
              <motion.div
                key={video.id}
                className="absolute w-full md:w-[70%] aspect-video rounded-3xl shadow-2xl transition-all duration-500 ease-out preserve-3d"
                style={{
                  transform: 'translateZ(0)',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden'
                }}
                initial={false}
                animate={{
                  x: `${xOffset}%`,
                  scale: scale,
                  opacity: opacity,
                  rotateY: rotateY,
                  zIndex: zIndex
                }}
                transition={{
                  duration: isMobile ? 0.3 : 0.6,
                  type: isMobile ? "tween" : "spring",
                  stiffness: isMobile ? 50 : 100,
                  damping: 20
                }}
                onClick={() => {
                  if (isPrev) prevSlide();
                  if (isNext) nextSlide();
                }}
              >
                {/* Card Content */}
                <div className={`relative w-full h-full rounded-2xl overflow-hidden bg-black/80 border border-white/10 ${isCurrent ? 'box-glow' : 'opacity-70'}`}>

                  {playingVideoId === video.videoId ? (
                    <div className="w-full h-full relative">
                      <iframe
                        ref={(el) => { iframeRefs.current[video.videoId] = el; }}
                        src={`https://www.youtube-nocookie.com/embed/${video.videoId}?controls=1&rel=0&modestbranding=1&start=${video.startTime || 0}&autoplay=${autoplayEnabled ? '1' : '0'}&mute=1&enablejsapi=1`}
                        className="w-full h-full absolute inset-0"
                        title={video.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        onLoad={(e) => {
                          const iframe = e.currentTarget;
                          
                          // Set up YouTube iframe API for better control
                          const setupYouTubeAPI = () => {
                            try {
                              // Post message to YouTube iframe to enable API
                              iframe.contentWindow?.postMessage(
                                JSON.stringify({
                                  event: 'listening',
                                  id: video.videoId
                                }),
                                'https://www.youtube.com'
                              );

                              // Listen for messages from YouTube
                              const messageHandler = (event: MessageEvent) => {
                                if (event.origin === 'https://www.youtube.com') {
                                  try {
                                    const data = JSON.parse(event.data);
                                    
                                    // Handle video end event
                                    if (data.event === 'onStateChange' && data.info === 0) {
                                      handleVideoEnd();
                                    }
                                  } catch (e) {
                                    // Ignore parsing errors
                                  }
                                }
                              };

                              window.addEventListener('message', messageHandler);

                              // Cleanup
                              return () => {
                                window.removeEventListener('message', messageHandler);
                              };
                            } catch (error) {
                              console.log('YouTube API setup failed, using fallback');
                            }
                          };

                          const cleanup = setupYouTubeAPI();

                          // Fallback: Auto-advance after typical video duration
                          const fallbackTimer = setTimeout(() => {
                            handleVideoEnd();
                          }, 180000); // 3 minutes

                          return () => {
                            cleanup?.();
                            clearTimeout(fallbackTimer);
                          };
                        }}
                      />
                    </div>
                  ) : (
                    <div
                      className="relative w-full h-full cursor-pointer group"
                      onClick={() => {
                        if (isPrev) {
                          prevSlide();
                        } else if (isNext) {
                          nextSlide();
                        } else {
                          // Play this video
                          handleVideoPlay(video.videoId);
                        }
                      }}
                    >
                      <img
                        src={`https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`}
                        alt={`${video.title} - Professional Lyric Video Portfolio Example`}
                        onError={(e) => {
                          const img = e.currentTarget;
                          if (!img.dataset.fallback) {
                            img.dataset.fallback = 'true';
                            img.src = `https://img.youtube.com/vi/${video.videoId}/default.jpg`;
                          } else {
                            img.src = `https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=640&h=360&fit=crop`;
                          }
                        }}
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

                      {/* Play Button Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center group-hover:bg-primary/90 transition-all duration-300 shadow-2xl transform group-hover:scale-110">
                          <Play size={36} className="text-white ml-1" fill="white" />
                        </div>
                      </div>

                      {/* Video Title */}
                      <div className="absolute bottom-4 left-4 right-4 text-center">
                        <h3 className="text-white font-bold text-lg line-clamp-2 mb-2">{video.title}</h3>
                        <p className="text-white/80 text-sm">
                          {!autoplayEnabled ? "Click anywhere to enable autoplay" : "Click to play"}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Reflection Effect */}
                {isCurrent && (
                  <div className="absolute top-full left-0 right-0 h-full overflow-hidden opacity-30 pointer-events-none transform scale-y-[-1] mt-2 mask-linear">
                    <img
                      src={`https://img.youtube.com/vi/${video.videoId}/hqdefault.jpg`}
                      className="w-full h-full object-cover blur-sm"
                      alt=""
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/80 to-transparent" />
                  </div>
                )}

              </motion.div>
            );
          })}

          {/* Nav Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 z-50 w-12 h-12 rounded-full bg-background/80 backdrop-blur border border-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 z-50 w-12 h-12 rounded-full bg-background/80 backdrop-blur border border-white/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
          >
            <ChevronRight size={24} />
          </button>

        </div>

        {/* View More CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-20"
        >
          <a
            href="https://www.instagram.com/lyricvideomakers/?igsh=a2x3aXBrOHM5Z2V2"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary/10 text-primary font-bold rounded-full hover:bg-primary hover:text-white transition-all duration-300 border border-primary/20 backdrop-blur-md"
          >
            View Full Portfolio
            <ChevronRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
