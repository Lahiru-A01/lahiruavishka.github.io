import { useEffect, useState } from "react";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Types and erases each phrase in turn. */
export function useTyped(phrases) {
  const [text, setText] = useState(phrases[0]);
  useEffect(() => {
    if (reduced()) return;
    let p = 0, i = 0, erasing = false, timer;
    const tick = () => {
      const word = phrases[p];
      setText(word.slice(0, i));
      let delay = erasing ? 40 : 80;
      if (!erasing && i === word.length) { erasing = true; delay = 1600; }
      else if (erasing && i === 0) { erasing = false; p = (p + 1) % phrases.length; delay = 350; }
      i += erasing ? -1 : 1;
      timer = setTimeout(tick, delay);
    };
    tick();
    return () => clearTimeout(timer);
  }, [phrases]);
  return text;
}

/** Returns the id of the section currently in view. */
export function useActiveSection(ids) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

/** Dark/light theme that remembers the choice. */
export function useTheme() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme || "dark");
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* storage unavailable */ }
    setTheme(next);
  };
  return [theme, toggle];
}
