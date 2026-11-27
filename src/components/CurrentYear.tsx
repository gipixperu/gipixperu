"use client";

import { useSyncExternalStore } from "react";

// Año actual para el copyright, sin tener que cambiarlo a mano cada enero.
// Con cacheComponents la fecha no se puede leer durante el prerender (quedaría
// congelada en el año del build), así que el servidor no la lee (null) y el
// navegador pone el año al cargar la página.
const noop = () => () => {};
const thisYear = () => new Date().getFullYear();
const onServer = () => null;

export function CurrentYear() {
  return useSyncExternalStore(noop, thisYear, onServer);
}
