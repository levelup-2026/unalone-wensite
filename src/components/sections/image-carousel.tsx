"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./image-carousel.module.css";

const feedback = [
  "Reflecting on personal goals after a session",
  "Feeling calmer after a writing exercise",
  "Starting a conversation at a storytelling event",
  "Reflecting on progress after a coaching session",
  "Feeling comfortable sharing sensitive experiences",
  "Getting started with a first book",
  "Practising emotional regulation before bed",
  "Feedback on the session’s key takeaways",
  "Finding a more structured fitness routine",
];

function chatImage(index: number) {
  return `/unalone-funnel/chats/${String(index + 6).padStart(2, "0")}-gallery-${index + 1}.webp`;
}

export function ImageCarousel() {
  const row = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const gallery = row.current;
    if (!gallery || paused) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let position = gallery.scrollLeft;
    let last = performance.now();
    let frame: number;
    function advance(now: number) {
      if (!gallery) return;
      if (!reduced.matches && !gallery.matches(":hover, :focus-within") && !dialog.current?.open) {
        position += Math.min(now - last, 50) * 0.032;
        if (position >= gallery.scrollWidth / 2) position -= gallery.scrollWidth / 2;
        gallery.scrollLeft = position;
      } else {
        position = gallery.scrollLeft;
      }
      last = now;
      frame = requestAnimationFrame(advance);
    }
    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }, [paused]);

  function change(by: number) {
    setSelected(i => (i + by + feedback.length) % feedback.length);
  }

  return (
    <section className={styles.gallery} aria-label="Feedback" aria-roledescription="carousel">
      <div>
        <div className={styles.heading}>
          <h2>Real Stories. Real Experiences.</h2>
          <button type="button" className={styles.pause} onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play carousel" : "Pause carousel"}>
            {paused ? "▶" : "Ⅱ"}
          </button>
        </div>
        <div className={styles.row} ref={row} onTouchStart={() => setPaused(true)}>
          {[0, 1].map(copy => (
            <div key={copy} className={styles.group} aria-hidden={copy === 1}>
              {feedback.map((description, index) => (
                <button type="button" key={description} className={styles.slide}
                  tabIndex={copy ? -1 : 0} aria-label={`Open feedback ${index + 1}: ${description}`}
                  onClick={() => { setSelected(index); dialog.current?.showModal(); }}>
                  <Image src={chatImage(index)} alt={description} width={739} height={1600} unoptimized />
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      <dialog ref={dialog} className={styles.viewer} aria-label="Feedback preview"
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        onKeyDown={e => {
          if (e.key === "ArrowLeft") change(-1);
          if (e.key === "ArrowRight") change(1);
        }}>
        <div>
          <div className={styles.heading}>
            <strong aria-live="polite">Message {selected + 1} of {feedback.length}</strong>
            <button type="button" aria-label="Close" onClick={() => dialog.current?.close()}>×</button>
          </div>
          <Image src={chatImage(selected)} alt={feedback[selected]} width={739} height={1600} unoptimized />
          <div className={styles.heading}>
            <button type="button" aria-label="Previous message" onClick={() => change(-1)}>←</button>
            <button type="button" aria-label="Next message" onClick={() => change(1)}>→</button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
