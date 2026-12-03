"use client";

import { useEffect, useState } from "react";

export default function HeroImageSlider({ images, initialIndex = 0 }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    if (!images || images.length <= 1) return;

    // Prottek 10 second porpor randomly hero image change hobe
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        let next = Math.floor(Math.random() * images.length);
        if (next === prev) {
          next = (prev + 1) % images.length;
        }
        return next;
      });
    }, 10000);

    return () => clearInterval(interval);
  }, [images]);

  const currentImage = images[currentIndex] || images[0];

  return (
    <img
      key={currentImage.src}
      src={currentImage.src}
      alt={currentImage.alt}
      className="h-[350px] w-full object-cover transition-opacity duration-500 sm:h-[450px]"
    />
  );
}
