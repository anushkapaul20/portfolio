import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Subtle tactile 3D tilt wrapper with glossy hover sheen for collectible cards.
 */
export function TiltCard({ children, className = '' }) {
  const prefersReduced = useReducedMotion();
  const [style, setStyle] = useState({});

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const handleMove = (event) => {
    if (event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 9;
    const rotateX = (0.5 - py) * 9;
    setStyle({
      transform: `perspective(750px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-2px)`,
      transition: 'transform 90ms ease-out',
    });
  };

  const handleLeave = () => {
    setStyle({
      transform: 'perspective(750px) rotateX(0deg) rotateY(0deg) translateY(0px)',
      transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
    });
  };

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={style}
      className={className}
    >
      {children}
    </div>
  );
}

