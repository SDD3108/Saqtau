"use client";
import { useEffect } from "react";
export default function useSiteMotion() {
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    if (!window.IntersectionObserver || !Element.prototype.animate) return;
    const registered = new WeakSet();
    const animations = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          observer.unobserve(target);
          if (media.matches) return;
          const animation = target.animate(
            [
              { opacity: 0, transform: "translateY(14px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            { duration: 400, easing: "cubic-bezier(.2,.7,.2,1)" },
          );
          animations.add(animation);
          animation.finished
            .then(() => animations.delete(animation))
            .catch(() => animations.delete(animation));
        });
      },
      { threshold: 0.12 },
    );
    const scan = () =>
      document
        .querySelectorAll(
          ".section-heading,.feature-copy,.pilots-grid article,.founders article,.advisors article",
        )
        .forEach((el) => {
          if (!registered.has(el)) {
            registered.add(el);
            observer.observe(el);
          }
        });
    const reduce = () => {
      if (media.matches) animations.forEach((a) => a.cancel());
    };
    scan();
    const mutations = new MutationObserver(scan);
    mutations.observe(document.querySelector("main") || document.body, {
      childList: true,
      subtree: true,
    });
    media.addEventListener("change", reduce);
    return () => {
      observer.disconnect();
      mutations.disconnect();
      media.removeEventListener("change", reduce);
      animations.forEach((a) => a.cancel());
    };
  }, []);
}
