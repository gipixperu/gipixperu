"use client";

import { useEffect } from "react";

// Muestra cada elemento .reveal la primera vez que entra en pantalla (una sola vez).
// La animación vive en globals.css; aquí solo se añade la clase .is-in.
// También vigila los .reveal que aparecen después de cargar (componentes que se
// montan más tarde o recarga en caliente en desarrollo), para que ninguno quede oculto.
export function RevealObserver() {
  useEffect(() => {
    const show = (el: Element) => el.classList.add("is-in");

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach(show);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          show(e.target);
          io.unobserve(e.target);
        }
      },
      // Se dispara cuando el elemento ya asomó un poco, no justo en el borde.
      { rootMargin: "0px 0px -8% 0px" },
    );

    const watch = (root: ParentNode) =>
      root.querySelectorAll(".reveal:not(.is-in)").forEach((el) => io.observe(el));
    watch(document);

    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          if (n.matches(".reveal:not(.is-in)")) io.observe(n);
          watch(n);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
