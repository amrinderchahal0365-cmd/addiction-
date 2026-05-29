"use client";

import { cn } from "@/lib/utils";
import Image, { type ImageProps } from "next/image";
import { useState } from "react";

type Props = Omit<ImageProps, "src" | "alt"> & {
  src: string;
  alt: string;
  containerClassName?: string;
  /** When the real photo is not yet present, show a polished placeholder */
  fallback?: boolean;
};

/**
 * Image wrapper that:
 *  - gracefully falls back to a luxury shimmer placeholder if the file is missing
 *  - assumes the file lives at /public/<src>
 */
export default function SmartImage({
  src,
  alt,
  className,
  containerClassName,
  fill = true,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  ...rest
}: Props) {
  const [errored, setErrored] = useState(false);
  const showPlaceholder = errored;

  return (
    <div className={cn("relative overflow-hidden", containerClassName)}>
      {!showPlaceholder ? (
        <Image
          src={src}
          alt={alt}
          fill={fill}
          sizes={sizes}
          priority={priority}
          onError={() => setErrored(true)}
          className={cn("object-cover", className)}
          {...rest}
        />
      ) : (
        <div className={cn("img-placeholder absolute inset-0 flex items-center justify-center", className)}>
          <div className="text-center">
            <div className="mb-2 text-[10px] uppercase tracking-[0.4em] text-ink-muted">
              Addiction Fitness Factory
            </div>
            <div className="gold-text text-lg font-extrabold tracking-wider">{alt}</div>
          </div>
        </div>
      )}
    </div>
  );
}
