"use client";
import * as React from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
} from "framer-motion";

interface iISmoothScrollHeroProps {
  scrollHeight: number;
  desktopImage: string;
  mobileImage: string;
  initialClipPercentage: number;
  finalClipPercentage: number;
  /** Alt text for the hero image */
  imageAlt?: string;
}

const SmoothScrollHeroBackground: React.FC<iISmoothScrollHeroProps> = ({
  scrollHeight,
  desktopImage,
  mobileImage,
  initialClipPercentage,
  finalClipPercentage,
  imageAlt = "Hero background",
}) => {
  const { scrollY } = useScroll();

  const clipStart = useTransform(scrollY, [0, scrollHeight], [initialClipPercentage, 0]);
  const clipEnd   = useTransform(scrollY, [0, scrollHeight], [finalClipPercentage, 100]);
  const clipPath  = useMotionTemplate`polygon(${clipStart}% ${clipStart}%, ${clipEnd}% ${clipStart}%, ${clipEnd}% ${clipEnd}%, ${clipStart}% ${clipEnd}%)`;

  // Animate scale instead of backgroundSize — works with next/image object-cover
  const scale = useTransform(scrollY, [0, scrollHeight + 500], [1.7, 1.0]);

  return (
    <motion.div
      className="sticky top-0 h-screen w-full overflow-hidden"
      style={{ clipPath, willChange: "clip-path", backgroundColor: "#ffffff" }}
    >
      {/* next/image handles WebP conversion, lazy loading, and srcset automatically */}
      <motion.div className="absolute inset-0" style={{ scale }}>
        {/* Mobile image */}
        <Image
          src={mobileImage}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center md:hidden"
        />
        {/* Desktop image */}
        <Image
          src={desktopImage}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center hidden md:block"
        />
      </motion.div>
    </motion.div>
  );
};

export { SmoothScrollHeroBackground };

const SmoothScrollHero: React.FC<iISmoothScrollHeroProps> = ({
  scrollHeight = 1500,
  desktopImage = "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80",
  mobileImage  = "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
  initialClipPercentage = 25,
  finalClipPercentage   = 75,
  imageAlt,
}) => {
  return (
    <div style={{ height: `calc(${scrollHeight}px + 100vh)` }} className="relative w-full">
      <SmoothScrollHeroBackground
        scrollHeight={scrollHeight}
        desktopImage={desktopImage}
        mobileImage={mobileImage}
        initialClipPercentage={initialClipPercentage}
        finalClipPercentage={finalClipPercentage}
        imageAlt={imageAlt}
      />
    </div>
  );
};

export default SmoothScrollHero;
