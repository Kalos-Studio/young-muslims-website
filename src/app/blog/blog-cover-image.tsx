"use client";

import Image, { type ImageLoader, type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import type { SanityImageObject } from "@sanity/image-url";
import { sanityImageUrl } from "@/lib/sanity-image";

type Props = ImageProps & {
  coverImage?: SanityImageObject;
  wide?: boolean;
};

export function BlogCoverImage({
  coverImage,
  wide = false,
  src,
  alt,
  ...props
}: Props) {
  const ref = useRef<HTMLImageElement>(null);
  const [ratio, setRatio] = useState<number | null>(null);

  useEffect(() => {
    const container = ref.current?.parentElement;
    if (!coverImage || !container) return;
    // Crop to the real responsive frame, so CSS object-cover does not discard
    // the focal point after Sanity has already applied the editor's crop.
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) setRatio(width / height);
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, [coverImage]);

  // Each srcset candidate is requested from Sanity at its own width (and
  // the frame's height for it), so the browser picks a crisp one for the
  // rendered size and DPR. Before, one fixed crop (1600px wide, 800 for a
  // card) went through Next's optimizer, which cannot add pixels: a full-
  // bleed hero at DPR 2 (2880px) or a card at DPR 3 drew it upscaled.
  const aspect = ratio ?? (wide ? 8 / 3 : 1);
  const loader: ImageLoader | undefined = coverImage
    ? ({ width, quality }) =>
        `${sanityImageUrl(
          coverImage,
          width,
          Math.max(1, Math.round(width / aspect)),
        )}&auto=format&q=${quality ?? 75}`
    : undefined;
  return (
    <Image
      {...props}
      ref={ref}
      loader={loader}
      src={
        coverImage
          ? sanityImageUrl(
              coverImage,
              1600,
              Math.max(1, Math.round(1600 / aspect)),
            )
          : src
      }
      alt={alt}
    />
  );
}
