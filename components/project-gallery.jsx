"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const arrowButton =
  "absolute top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white ring-1 ring-white/25 transition hover:bg-black/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";

/**
 * A project's screenshot frame on the card. Clicking it opens the screenshots full-screen,
 * with arrows, arrow keys and swipe to step through when there is more than one.
 */
export default function ProjectGallery({ name, images, wide = false }) {
  const dialogRef = useRef(null);
  const touchStartX = useRef(null);
  const [index, setIndex] = useState(null);

  const open = index !== null;
  const count = images.length;
  const cover = images[0];
  const current = open ? images[index] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const close = () => setIndex(null);
  const step = (delta) => setIndex((value) => (value === null ? value : (value + delta + count) % count));

  const onKeyDown = (event) => {
    if (count < 2) return;
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  const onTouchEnd = (event) => {
    if (touchStartX.current === null || count < 2) return;
    const moved = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
  };

  const closeOnBackdrop = (event) => {
    if (event.target === event.currentTarget) close();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIndex(0)}
        aria-label={count > 1 ? `View ${count} screenshots of ${name}` : `Enlarge screenshot of ${name}`}
        className={`${wide ? "aspect-[2/1]" : "aspect-[16/10]"} relative flex w-full cursor-zoom-in flex-col overflow-hidden rounded-2xl bg-neutral-100 px-6 pt-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-700 dark:bg-neutral-900 dark:focus-visible:outline-cyan-400 md:px-10 md:pt-10`}
      >
        <Image
          src={cover.src}
          width={cover.width}
          height={cover.height}
          alt={cover.alt}
          sizes={wide ? "(min-width: 768px) 820px, 100vw" : "(min-width: 768px) 400px, 100vw"}
          priority={wide}
          className="min-h-0 w-full flex-1 rounded-t-lg object-cover object-top shadow-[0_10px_40px_rgba(0,0,0,0.10)] ring-1 ring-black/5 transition duration-500 ease-out group-hover:-translate-y-1.5 dark:brightness-90 dark:ring-white/10"
        />
        {count > 1 && (
          <span
            aria-hidden="true"
            className="absolute bottom-3 right-3 rounded-full bg-neutral-900/80 px-2.5 py-1 font-mono text-xs text-white"
          >
            1 / {count}
          </span>
        )}
      </button>

      <dialog
        ref={dialogRef}
        onClose={close}
        onKeyDown={onKeyDown}
        aria-label={`${name} screenshots`}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-white backdrop:bg-black/90"
      >
        {current && (
          <div
            className="flex h-full flex-col"
            onTouchStart={(event) => {
              touchStartX.current = event.touches[0].clientX;
            }}
            onTouchEnd={onTouchEnd}
          >
            <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-6">
              <p className="text-sm">
                <span className="font-medium">{name}</span>
                {current.caption && <span className="text-neutral-400"> · {current.caption}</span>}
              </p>
              <div className="flex items-center gap-3">
                {count > 1 && (
                  <span className="font-mono text-xs text-neutral-400">
                    {index + 1} / {count}
                  </span>
                )}
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close"
                  className="rounded-full p-2 text-neutral-300 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                >
                  <X className="h-5 w-5" aria-hidden="true"/>
                </button>
              </div>
            </div>

            <div
              className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 md:px-20"
              onClick={closeOnBackdrop}
            >
              <Image
                key={current.src}
                src={current.src}
                width={current.width}
                height={current.height}
                alt={current.alt}
                sizes="100vw"
                className="h-auto max-h-full w-auto max-w-full rounded-lg object-contain"
              />
              {count > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous screenshot"
                    className={`${arrowButton} left-2 md:left-5`}
                  >
                    <ChevronLeft className="h-6 w-6" aria-hidden="true"/>
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next screenshot"
                    className={`${arrowButton} right-2 md:right-5`}
                  >
                    <ChevronRight className="h-6 w-6" aria-hidden="true"/>
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
