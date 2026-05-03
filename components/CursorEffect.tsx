"use client";

import { useEffect, useRef } from "react";

export default function CursorEffect() {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const outerPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) return;

    const handleMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (innerRef.current) {
        innerRef.current.style.left = `${e.clientX}px`;
        innerRef.current.style.top = `${e.clientY}px`;
      }
    };

    const animateOuter = () => {
      outerPos.current.x += (pos.current.x - outerPos.current.x) * 0.15;
      outerPos.current.y += (pos.current.y - outerPos.current.y) * 0.15;

      if (outerRef.current) {
        outerRef.current.style.left = `${outerPos.current.x}px`;
        outerRef.current.style.top = `${outerPos.current.y}px`;
      }
      requestAnimationFrame(animateOuter);
    };

    const handleEnterLink = () => {
      outerRef.current?.classList.add("hover");
    };
    const handleLeaveLink = () => {
      outerRef.current?.classList.remove("hover");
    };

    const addLinkListeners = () => {
      const links = document.querySelectorAll("a, button, [data-cursor]");
      links.forEach((link) => {
        link.addEventListener("mouseenter", handleEnterLink);
        link.addEventListener("mouseleave", handleLeaveLink);
      });
    };

    window.addEventListener("mousemove", handleMove);
    animateOuter();
    addLinkListeners();

    // Re-attach on DOM changes
    const observer = new MutationObserver(addLinkListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", handleMove);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={outerRef} className="cursor-outer" />
      <div ref={innerRef} className="cursor-inner" />
    </>
  );
}
