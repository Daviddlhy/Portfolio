"use client";

import type { ImageLoaderProps } from "next/image";

export default function imageLoader({ src, width }: ImageLoaderProps) {
  const name = src.replace(/^\//, "").replace(/\.[^.]+$/, "");
  return `/images/${name}-${width}.webp`;
}
