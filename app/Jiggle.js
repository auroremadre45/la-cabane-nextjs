"use client";
import { useEffect } from "react";

let ac;
function shake() {
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === "suspended") ac.resume();
    const sr = ac.sampleRate, len = Math.floor(sr * 0.75);
    const buf = ac.createBuffer(1, len, sr), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const x = i / len;
      const swell = Math.pow(Math.abs(Math.sin(x * Math.PI * 4)), 1.4) * (1 - x) * Math.min(1, x * 12);
      const n = Math.random() < 0.25 ? (Math.random() * 2 - 1) * 0.7 : (Math.random() * 2 - 1) * 0.3;
      d[i] = n * swell;
    }
    const s = ac.createBufferSource(); s.buffer = buf;
    const hp = ac.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 2800;
    const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 9000;
    const g = ac.createGain(); g.gain.value = 0.22;
    s.connect(hp); hp.connect(lp); lp.connect(g); g.connect(ac.destination); s.start();
  } catch (e) {}
}

export default function Jiggle() {
  useEffect(() => {
    const flowers = document.querySelectorAll(".flower");
    const handlers = [];
    flowers.forEach((f) => {
      const onClick = () => {
        f.classList.remove("jiggle");
        void f.getBoundingClientRect();
        f.classList.add("jiggle");
        shake();
      };
      const onEnd = () => f.classList.remove("jiggle");
      f.addEventListener("click", onClick);
      f.addEventListener("animationend", onEnd);
      handlers.push([f, onClick, onEnd]);
    });
    return () =>
      handlers.forEach(([f, c, e]) => {
        f.removeEventListener("click", c);
        f.removeEventListener("animationend", e);
      });
  }, []);
  return null;
}
