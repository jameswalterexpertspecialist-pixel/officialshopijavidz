import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';

const SERVICES = [
  { label: 'Web Design', className: 'globe-service-one' },
  { label: 'Digital Marketing', className: 'globe-service-two' },
  { label: 'Ads Management', className: 'globe-service-three' },
  { label: 'Video Animation', className: 'globe-service-four' },
  { label: 'UGC Content', className: 'globe-service-five' },
  { label: 'SEO', className: 'globe-service-six' },
  { label: 'Branding', className: 'globe-service-seven' },
  { label: 'E-commerce Optimization', className: 'globe-service-eight' },
];

type Rotation = { x: number; y: number };
type Velocity = { x: number; y: number };

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export default function InteractiveGlobe({ size = 420 }: { size?: number }) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [rotation, setRotation] = useState<Rotation>({ x: -8, y: 0 });
  const [dragging, setDragging] = useState(false);
  const rotationRef = useRef<Rotation>({ x: -8, y: 0 });
  const velocityRef = useRef<Velocity>({ x: 0, y: 0 });
  const draggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0, time: 0 });
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => {
      reducedMotionRef.current = mediaQuery.matches;
      setReducedMotion(mediaQuery.matches);
    };
    updateMotion();
    mediaQuery.addEventListener('change', updateMotion);
    return () => mediaQuery.removeEventListener('change', updateMotion);
  }, []);

  useEffect(() => {
    let frame = 0;
    let previousTime = performance.now();

    const animate = (time: number) => {
      const delta = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;
      const currentRotation = rotationRef.current;
      const velocity = velocityRef.current;

      if (!draggingRef.current && !reducedMotionRef.current) {
        currentRotation.y += (16 + velocity.x) * delta;
        currentRotation.x = clamp(currentRotation.x + velocity.y * delta, -25, 25);
        velocity.x *= Math.pow(0.9, delta * 60);
        velocity.y *= Math.pow(0.84, delta * 60);
      }

      setRotation({ ...currentRotation });
      frame = window.requestAnimationFrame(animate);
    };

    frame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const updateRotation = (nextRotation: Rotation) => {
    rotationRef.current = nextRotation;
    setRotation({ ...nextRotation });
  };

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    draggingRef.current = true;
    setDragging(true);
    velocityRef.current = { x: 0, y: 0 };
    lastPointerRef.current = { x: event.clientX, y: event.clientY, time: performance.now() };
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;

    const now = performance.now();
    const elapsed = Math.max((now - lastPointerRef.current.time) / 1000, 0.008);
    const deltaX = event.clientX - lastPointerRef.current.x;
    const deltaY = event.clientY - lastPointerRef.current.y;
    const nextRotation = {
      x: clamp(rotationRef.current.x - deltaY * 0.3, -25, 25),
      y: rotationRef.current.y + deltaX * 0.45,
    };

    velocityRef.current = {
      x: clamp((deltaX * 0.45) / elapsed, -420, 420),
      y: clamp((-deltaY * 0.3) / elapsed, -220, 220),
    };
    lastPointerRef.current = { x: event.clientX, y: event.clientY, time: now };
    updateRotation(nextRotation);
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    draggingRef.current = false;
    setDragging(false);
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 24 : 12;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight' && event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    const horizontal = event.key === 'ArrowLeft' ? -step : event.key === 'ArrowRight' ? step : 0;
    const vertical = event.key === 'ArrowUp' ? -step * 0.6 : event.key === 'ArrowDown' ? step * 0.6 : 0;
    updateRotation({
      x: clamp(rotationRef.current.x + vertical, -25, 25),
      y: rotationRef.current.y + horizontal,
    });
  };

  const normalizedRotation = ((rotation.y % 360) + 360) % 360;
  const globeStyle = {
    '--globe-size': `${size}px`,
    '--globe-rotation': `${rotation.y}deg`,
    '--globe-tilt': `${rotation.x}deg`,
    '--globe-map-shift': `${-normalizedRotation * 0.55}px`,
    '--globe-light-x': `${clamp(rotation.y * 0.04, -18, 18)}px`,
    '--globe-light-y': `${clamp(rotation.x * 0.35, -12, 12)}px`,
  } as CSSProperties;

  return (
    <div
      className={`realistic-globe ${reducedMotion ? 'reduced-motion' : ''} ${dragging ? 'is-dragging' : ''}`}
      style={globeStyle}
      aria-label="Interactive globe showing connected digital services. Drag or swipe to rotate it."
      role="img"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={() => { draggingRef.current = false; setDragging(false); }}
      onLostPointerCapture={() => { draggingRef.current = false; setDragging(false); }}
    >
      <div className="globe-shadow" />
      <div className="globe-orbit globe-orbit-wide" />
      <div className="globe-orbit globe-orbit-tall" />
      <div className="globe-sphere">
        <div className="globe-texture" />
        <div className="globe-grid" />
        <div className="globe-shade" />
      </div>
      <div className="globe-atmosphere" />
      <div className="globe-service-labels" aria-hidden="true">
        {SERVICES.map((service) => (
          <span key={service.label} className={`globe-service ${service.className}`}>
            <i />{service.label}
          </span>
        ))}
      </div>
      <p className="globe-hint">Drag or swipe to explore</p>
    </div>
  );
}
