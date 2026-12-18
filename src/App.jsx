import { useEffect } from "react";
import Lenis from "lenis";
import Navbar from "./components/Navbar";
import ScrollIndicator from "./components/ScrollIndicator";
import HomePage from "./pages/HomePage";

function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return null;
}

export default function App() {
  return (
    <>
      <SmoothScroll />
      <ScrollIndicator />
      <Navbar />
      <main>
        <HomePage />
      </main>
    </>
  );
}
