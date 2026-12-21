import type { ReactNode } from "react";

export function Policy({ children }: { children: ReactNode }) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-16 leading-7 text-[var(--navy)] [&_h1]:mb-6 [&_h1]:text-4xl [&_h1]:font-bold [&_h2]:mt-9 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-semibold [&_h3]:mt-5 [&_h3]:font-bold [&_p]:mb-3">
      {children}
      <a className="mt-6 inline-block font-semibold underline underline-offset-4" href="https://lup.trainedbyyvs.com/call-purchase">
        Back to booking
      </a>
    </article>
  );
}
