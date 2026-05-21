import React, { useState, useEffect } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState({ x: 0, y: 0 });
  const [clicked, setClicked] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    // Check if device supports touch
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    setHidden(false);

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseDown = () => setClicked(true);
    const handleMouseUp = () => setClicked(false);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('clickable')
      ) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Update trail with a slight lag for smooth fluid motion
  useEffect(() => {
    let animationFrameId: number;
    
    const updateTrail = () => {
      setTrail((prev) => {
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        return {
          x: prev.x + dx * 0.15,
          y: prev.y + dy * 0.15,
        };
      });
      animationFrameId = requestAnimationFrame(updateTrail);
    };

    animationFrameId = requestAnimationFrame(updateTrail);
    return () => cancelAnimationFrame(animationFrameId);
  }, [position]);

  if (hidden) return null;

  return (
    <>
      {/* Main Cursor Dot */}
      <div
        className={`fixed top-0 left-0 w-3 h-3 rounded-full pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ${
          clicked ? 'scale-75' : hovered ? 'scale-150' : 'scale-100'
        }`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          background: hovered ? '#ff007f' : '#00f0ff',
          boxShadow: hovered 
            ? '0 0 10px #ff007f, 0 0 20px #ff007f' 
            : '0 0 10px #00f0ff, 0 0 20px #00f0ff',
        }}
      />
      
      {/* Trailing Outer Ring */}
      <div
        className={`fixed top-0 left-0 w-8 h-8 rounded-full border pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
          clicked ? 'scale-50 opacity-80' : hovered ? 'scale-150 opacity-40' : 'scale-100 opacity-60'
        }`}
        style={{
          left: `${trail.x}px`,
          top: `${trail.y}px`,
          borderColor: hovered ? '#ff007f' : '#9d4edd',
          boxShadow: hovered 
            ? '0 0 8px rgba(255, 0, 127, 0.4)' 
            : '0 0 8px rgba(157, 78, 221, 0.4)',
        }}
      />
    </>
  );
}