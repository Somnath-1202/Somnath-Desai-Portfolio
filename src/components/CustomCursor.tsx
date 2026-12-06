import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  });
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  const cursorX = useSpring(-100, { stiffness: 450, damping: 32, mass: 0.5 });
  const cursorY = useSpring(-100, { stiffness: 450, damping: 32, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, input, textarea, [data-cursor="interactive"]')) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden -translate-x-1/2 -translate-y-1/2 md:block"
      style={{ x: cursorX, y: cursorY }}
    >
      <motion.div
        animate={{
          width: hovered ? 42 : 26,
          height: hovered ? 42 : 26,
          borderColor: hovered ? 'rgba(34, 211, 238, 0.8)' : 'rgba(96, 165, 250, 0.45)',
          backgroundColor: hovered ? 'rgba(34, 211, 238, 0.08)' : 'rgba(34, 211, 238, 0)',
        }}
        transition={{ duration: 0.18 }}
        className="flex items-center justify-center rounded-full border backdrop-blur-[1px]"
      >
        <div className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
      </motion.div>
    </motion.div>
  );
}
