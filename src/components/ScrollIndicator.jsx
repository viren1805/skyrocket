import { useEffect, useRef, useState } from "react";

export default function ScrollIndicator() {
  const [thumb, setThumb] = useState({ height: 0, top: 0, scrollable: false });
  const [visible, setVisible] = useState(false);
  const hideTimerRef = useRef(null);

  useEffect(() => {
    const updateThumb = () => {
      const { scrollHeight, clientHeight } = document.documentElement;
      const maxScroll = scrollHeight - clientHeight;
      if (maxScroll <= 0) {
        setThumb({ height: 0, top: 0, scrollable: false });
        return;
      }

      const trackPadding = 8;
      const trackHeight = clientHeight - trackPadding * 2;
      const rawHeight = (clientHeight / scrollHeight) * trackHeight;
      const height = Math.max(36, Math.min(rawHeight, trackHeight));
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const top = trackPadding + progress * (trackHeight - height);

      setThumb({ height, top, scrollable: true });
    };

    const handleScroll = () => {
      updateThumb();
      setVisible(true);
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
      }
      hideTimerRef.current = setTimeout(() => {
        setVisible(false);
      }, 1000);
    };

    updateThumb();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateThumb, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateThumb);
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
      }
    };
  }, []);

  if (!thumb.scrollable) return null;

  return (
    <div
      className="floating-scroll-indicator"
      aria-hidden="true"
      style={{
        height: `${thumb.height}px`,
        transform: `translateY(${thumb.top}px)`,
        opacity: visible ? 1 : 0,
      }}
    />
  );
}
