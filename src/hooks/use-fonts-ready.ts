import { useEffect, useState } from "react";

const FONTS = [
  "1em Anton",
  "1em Allison",
  "400 1em Inter",
  "500 1em Inter",
  "600 1em Inter",
  "700 1em Inter",
  "400 1em 'JetBrains Mono'",
  "500 1em 'JetBrains Mono'",
];

/** Starts as soon as this file is read, so the fonts download while the page is being built. */
const fontsLoaded = document.fonts ? Promise.all(FONTS.map((font) => document.fonts.load(font))) : Promise.resolve();

/**
 * True once the fonts are in place, so the page isn't laid out again while things are moving.
 * Never waits longer than `longestWait`.
 */
export const useFontsReady = (longestWait = 900) => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const done = () => {
      // Two frames: the first one lays the page out with the new fonts.
      requestAnimationFrame(() => requestAnimationFrame(() => !cancelled && setReady(true)));
    };
    const timer = setTimeout(done, longestWait);
    fontsLoaded.then(done, done);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [longestWait]);

  return ready;
};
