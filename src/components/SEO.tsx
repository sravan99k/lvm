import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOProps {
    title?: string;
    description?: string;
    keywords?: string;
    ogImage?: string;
    noindex?: boolean;
}

export const SEO = ({
    title = "Lyric Video Makers | Professional Music Video Production",
    description = "Professional lyric video production for musicians & artists. 350+ videos created, 98% satisfaction rate, 48h delivery. Packages from $40.",
    keywords = "lyric video maker, music video production, animated lyric videos",
    ogImage = "https://lyricvideomakers.com/og-image.jpg",
    noindex = false
}: SEOProps) => {
    const location = useLocation();

    useEffect(() => {
        // Update document title
        document.title = title;

        // Update meta tags
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) metaDescription.setAttribute('content', description);

        const metaKeywords = document.querySelector('meta[name="keywords"]');
        if (metaKeywords) metaKeywords.setAttribute('content', keywords);

        const metaRobots = document.querySelector('meta[name="robots"]');
        if (metaRobots && noindex) metaRobots.setAttribute('content', 'noindex, nofollow');

        // Update Open Graph tags
        const ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) ogTitle.setAttribute('content', title);

        const ogDescription = document.querySelector('meta[property="og:description"]');
        if (ogDescription) ogDescription.setAttribute('content', description);

        const ogImageTag = document.querySelector('meta[property="og:image"]');
        if (ogImageTag) ogImageTag.setAttribute('content', ogImage);

        // Update Twitter tags
        const twitterTitle = document.querySelector('meta[name="twitter:title"]');
        if (twitterTitle) twitterTitle.setAttribute('content', title);

        const twitterDescription = document.querySelector('meta[name="twitter:description"]');
        if (twitterDescription) twitterDescription.setAttribute('content', description);

        const twitterImage = document.querySelector('meta[name="twitter:image"]');
        if (twitterImage) twitterImage.setAttribute('content', ogImage);

        // Update canonical URL
        let canonical = document.querySelector('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement('link');
            canonical.setAttribute('rel', 'canonical');
            document.head.appendChild(canonical);
        }
        canonical.setAttribute('href', `https://lyricvideomakers.com${location.pathname}`);
    }, [title, description, keywords, ogImage, noindex, location.pathname]);

    return null;
};

// Structured Data Component - JSON-LD Schema
export const StructuredData = () => {
    useEffect(() => {
        // Remove existing structured data
        const existingScripts = document.querySelectorAll('script[type="application/ld+json"]');
        existingScripts.forEach(script => script.remove());

        // Organization Schema
        const organizationSchema = {
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Lyric Video Makers",
            "url": "https://lyricvideomakers.com",
            "logo": "https://lyricvideomakers.com/image-removebg-preview.png",
            "description": "Professional lyric video production for musicians and artists worldwide",
            "email": "Lyricvideo.submissions@gmail.com",
            "sameAs": [
                "https://www.instagram.com/lyricvideomakers",
                "https://twitter.com/LyricVideoMakers"
            ],
            "contactPoint": {
                "@type": "ContactPoint",
                "email": "Lyricvideo.submissions@gmail.com",
                "contactType": "Customer Service",
                "availableLanguage": ["English"]
            }
        };

        // Service Schema
        const serviceSchema = {
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "Professional Lyric Video Production",
            "provider": {
                "@type": "Organization",
                "name": "Lyric Video Makers"
            },
            "description": "Professional lyric video production services for music artists, including basic videos, premium 4K videos, and animated music videos",
            "serviceType": "Video Production",
            "areaServed": "Worldwide",
            "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Lyric Video Packages",
                "itemListElement": [
                    {
                        "@type": "Offer",
                        "itemOffered": {
                            "@type": "Service",
                            "name": "Basic Video Package",
                            "description": "1080p lyric video with basic text animations and stock backgrounds"
                        },
                        "price": "40",
                        "priceCurrency": "USD"
                    },
                    {
                        "@type": "Offer",
                        "itemOffered": {
                            "@type": "Service",
                            "name": "Premium Video Package",
                            "description": "4K lyric video with advanced text animations and custom backgrounds"
                        },
                        "price": "60",
                        "priceCurrency": "USD"
                    },
                    {
                        "@type": "Offer",
                        "itemOffered": {
                            "@type": "Service",
                            "name": "Animated Music Video",
                            "description": "Full animated music video with 4K rendering and custom animations"
                        },
                        "price": "150",
                        "priceCurrency": "USD"
                    }
                ]
            }
        };

        // Aggregate Rating Schema
        const ratingSchema = {
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Lyric Video Makers",
            "image": "https://lyricvideomakers.com/image-removebg-preview.png",
            "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "bestRating": "5",
                "worstRating": "1",
                "ratingCount": "290",
                "reviewCount": "290"
            },
            "priceRange": "$40-$150"
        };

        // Breadcrumb Schema
        const breadcrumbSchema = {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
                {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://lyricvideomakers.com/"
                },
                {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Portfolio",
                    "item": "https://lyricvideomakers.com/#work"
                },
                {
                    "@type": "ListItem",
                    "position": 3,
                    "name": "Pricing",
                    "item": "https://lyricvideomakers.com/#pricing"
                },
                {
                    "@type": "ListItem",
                    "position": 4,
                    "name": "Contact",
                    "item": "https://lyricvideomakers.com/#contact"
                }
            ]
        };

        // FAQ Schema
        const faqSchema = {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
                {
                    "@type": "Question",
                    "name": "How long does it take to create a lyric video?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Our average delivery time is 48 hours. Rush delivery options are available for urgent projects."
                    }
                },
                {
                    "@type": "Question",
                    "name": "What file formats do you deliver?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "We deliver videos in MP4 format optimized for YouTube, Instagram, TikTok, and other social media platforms. We can also provide custom formats upon request."
                    }
                },
                {
                    "@type": "Question",
                    "name": "Do you offer revisions?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Yes, we offer revisions to ensure you're completely satisfied with the final product. The number of revisions included depends on your chosen package."
                    }
                },
                {
                    "@type": "Question",
                    "name": "What do I need to provide?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "You'll need to provide the audio track of your song, the lyrics in text format, and any specific visual preferences or brand guidelines you want us to follow."
                    }
                },
                {
                    "@type": "Question",
                    "name": "What makes your service different?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "We combine professional quality with affordable pricing and fast delivery. With 98% client satisfaction and 350+ videos created, we've built a reputation for reliability and excellence."
                    }
                }
            ]
        };

        // Insert all schemas
        const schemas = [
            organizationSchema,
            serviceSchema,
            ratingSchema,
            breadcrumbSchema,
            faqSchema
        ];

        schemas.forEach((schema) => {
            const script = document.createElement('script');
            script.type = 'application/ld+json';
            script.textContent = JSON.stringify(schema);
            document.head.appendChild(script);
        });

        // Cleanup
        return () => {
            const scripts = document.querySelectorAll('script[type="application/ld+json"]');
            scripts.forEach(script => script.remove());
        };
    }, []);

    return null;
};
