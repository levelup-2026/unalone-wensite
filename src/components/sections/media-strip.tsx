"use client";

import { useEffect, useRef } from "react";
import styles from "@/app/home.module.css";

// The source is an animated banner. Canvas draws its first frame only.
const marks = [
  { name: "Josh Talks", x: 26, width: 136 },
  { name: "Government of India", x: 215, width: 198 },
  { name: "Forbes", x: 433, width: 226 },
];

export function MediaStrip() {
  const strip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const source = new Image();
    source.onload = () => {
      strip.current?.querySelectorAll("canvas").forEach((canvas, index) => {
        const { x, width } = marks[index];
        const context = canvas.getContext("2d");
        if (!context) return;
        context.drawImage(source, x, 18, width, 96, 0, 0, width, 96);
        canvas.hidden = false;
        canvas.nextElementSibling?.setAttribute("hidden", "");
      });
    };
    source.src = "/unalone-funnel/02-media.webp";
    return () => { source.onload = null; };
  }, []);

  return (
    <div ref={strip} className={styles.mediaStrip} role="group" aria-label="Media and recognition">
      {marks.map(({ name, width }) => (
        <div key={name}>
          <canvas hidden width={width} height={96} role="img" aria-label={name} />
          <span>{name}</span>
        </div>
      ))}
    </div>
  );
}
