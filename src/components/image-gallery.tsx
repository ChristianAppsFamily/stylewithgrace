"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { Photograph } from "@/components/editorial";
import type { SiteImage } from "@/lib/images";
import { sitePath } from "@/lib/site-path";

export function ImageGallery({ photographs }: { photographs: readonly [SiteImage, ...SiteImage[]] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const photograph = photographs[active];
  const hasMultiple = photographs.length > 1;

  function browse(delta: number) {
    setActive((index) => (index + delta + photographs.length) % photographs.length);
  }

  function openImage(index: number, button: HTMLButtonElement) {
    opener.current = button;
    setActive(index);
    setOpen(true);
    dialog.current?.showModal();
    closeButton.current?.focus();
  }

  function onClose() {
    setOpen(false);
    opener.current?.focus({ preventScroll: true });
  }

  function onKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (!hasMultiple) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      browse(event.key === "ArrowRight" ? 1 : -1);
    }
  }

  function onTouchStart(event: TouchEvent) {
    const touch = event.touches[0];
    touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
  }

  function onTouchEnd(event: TouchEvent) {
    const start = touchStart.current;
    const end = event.changedTouches[0];
    touchStart.current = null;
    if (!hasMultiple || !start || !end) return;
    const x = end.clientX - start.x;
    const y = end.clientY - start.y;
    if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y)) browse(x > 0 ? -1 : 1);
  }

  return (
    <>
      <div className="event-gallery">
        {photographs.map((asset, index) => (
          <figure key={asset.src}>
            <button type="button" className="gallery-image" aria-haspopup="dialog"
              aria-label={"Enlarge " + (index === 0 ? "full setting" : "detail photograph " + index)}
              onClick={(event) => openImage(index, event.currentTarget)}>
              <Photograph asset={asset} sizes={index === 0 ? "(min-width: 900px) 58vw, 92vw" : "(min-width: 900px) 32vw, 92vw"} preload={index === 0} />
              <span className="expand-image"><Expand size={18} aria-hidden="true" /></span>
            </button>
            <figcaption>{index === 0 ? "Full setting" : "Design detail"}{asset.status === "concept" && " · Illustrative concept"}</figcaption>
          </figure>
        ))}
      </div>
      <dialog ref={dialog} className="lightbox" aria-label="Celebration photographs" onClose={onClose} onKeyDown={onKeyDown}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="lightbox-inner">
          <div className="lightbox-top">
            <p aria-live="polite">Photograph {active + 1} of {photographs.length}</p>
            <button type="button" className="icon-button" ref={closeButton} onClick={() => dialog.current?.close()} aria-label="Close gallery">
              <X aria-hidden="true" />
            </button>
          </div>
          <div className="lightbox-stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            {open && <Image src={sitePath(photograph.src)} alt={photograph.alt} fill sizes="(min-width: 1200px) 1040px, 94vw" quality={85} />}
          </div>
          <div className="lightbox-bottom">
            {hasMultiple && <button type="button" className="icon-button" aria-label="Previous photograph" onClick={() => browse(-1)}><ChevronLeft aria-hidden="true" /></button>}
            <p>{photograph.alt}</p>
            {hasMultiple && <button type="button" className="icon-button" aria-label="Next photograph" onClick={() => browse(1)}><ChevronRight aria-hidden="true" /></button>}
          </div>
        </div>
      </dialog>
    </>
  );
}
