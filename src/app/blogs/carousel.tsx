"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./blogs.module.css";

export function Carousel({ children }: { children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  useEffect(() => {
    const row = track.current!;
    function update() {
      setEdges({
        start: row.scrollLeft < 1,
        end: row.scrollLeft + row.clientWidth >= row.scrollWidth - 1,
      });
    }
    const observer = new ResizeObserver(update);
    observer.observe(row);
    row.addEventListener("scroll", update);
    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", update);
    };
  }, [children]);

  function move(direction: number) {
    const row = track.current!;
    const step = row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left;
    row.scrollBy({ left: direction * step });
  }

  return (
    <div role="region" aria-label="Blog articles" aria-roledescription="carousel">
      <div className={styles.heading}>
        <h1>Blogs</h1>
        {!(edges.start && edges.end) && (
          <div className={styles.controls}>
            <button type="button" aria-label="Previous article" disabled={edges.start} onClick={() => move(-1)}>←</button>
            <button type="button" aria-label="Next article" disabled={edges.end} onClick={() => move(1)}>→</button>
          </div>
        )}
      </div>
      <div ref={track} className={styles.track}>{children}</div>
    </div>
  );
}
