import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from 'react';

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
const toRadians = (degrees: number) => degrees * Math.PI / 180;

function drawGlobe(context: CanvasRenderingContext2D, texture: HTMLCanvasElement, width: number, height: number, rotation: Rotation): void {
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(width, height) * 0.39;
  const bandStep = 4;
  const longitudeStep = 4;
  const textureWidth = texture.width / 2;
  const textureHeight = texture.height;

  context.clearRect(0, 0, width, height);
  context.save();
  context.translate(0, 8);
  context.fillStyle = 'rgba(0, 0, 0, .34)';
  context.filter = 'blur(14px)';
  context.beginPath();
  context.ellipse(centerX, centerY + radius * 1.05, radius * .72, radius * .12, 0, 0, Math.PI * 2);
  context.fill();
  context.restore();

  const glow = context.createRadialGradient(centerX - radius * .35, centerY - radius * .45, radius * .08, centerX, centerY, radius * 1.1);
  glow.addColorStop(0, 'rgba(123, 216, 231, .18)');
  glow.addColorStop(.62, 'rgba(15, 91, 112, .08)');
  glow.addColorStop(1, 'rgba(4, 15, 28, 0)');
  context.fillStyle = glow;
  context.beginPath();
  context.arc(centerX, centerY, radius * 1.25, 0, Math.PI * 2);
  context.fill();

  const verticalScale = 1 - Math.abs(rotation.x) * .004;
  context.save();
  context.translate(centerX, centerY);
  context.scale(1, verticalScale);
  context.translate(-centerX, -centerY);
  context.beginPath();
  context.arc(centerX, centerY, radius, 0, Math.PI * 2);
  context.clip();
  context.fillStyle = '#092638';
  context.fillRect(centerX - radius, centerY - radius, radius * 2, radius * 2);

  for (let latitude = -90; latitude < 90; latitude += bandStep) {
    const latitudeCenter = latitude + bandStep / 2;
    const latitudeRadians = toRadians(latitudeCenter);
    const projectedY = centerY - Math.sin(latitudeRadians) * radius;
    const bandHeight = Math.max(1, Math.cos(latitudeRadians) * radius * toRadians(bandStep) * 1.25);

    for (let longitude = -90; longitude < 90; longitude += longitudeStep) {
      const startRadians = toRadians(longitude);
      const endRadians = toRadians(longitude + longitudeStep);
      const latitudeWidth = Math.cos(latitudeRadians) * radius;
      const startX = centerX + Math.sin(startRadians) * latitudeWidth;
      const endX = centerX + Math.sin(endRadians) * latitudeWidth;
      const depth = Math.cos(startRadians);
      const sourceX = (((longitude + rotation.y + 180) % 360) + 360) % 360 / 360 * textureWidth;
      const sourceY = (90 - latitude) / 180 * textureHeight;
      const sourceWidth = textureWidth * longitudeStep / 360;
      const sourceHeight = Math.max(1, textureHeight * bandStep / 180);

      context.globalAlpha = .48 + Math.max(depth, 0) * .52;
      context.drawImage(texture, sourceX, sourceY, sourceWidth, sourceHeight, startX, projectedY - bandHeight / 2, Math.max(1, endX - startX + 1), bandHeight);
    }
  }

  context.globalAlpha = .2;
  context.strokeStyle = '#a8e8ed';
  context.lineWidth = 1;
  for (let latitude = -60; latitude <= 60; latitude += 30) {
    const latitudeRadians = toRadians(latitude);
    const projectedY = centerY - Math.sin(latitudeRadians) * radius;
    const projectedWidth = Math.cos(latitudeRadians) * radius;
    context.beginPath();
    context.moveTo(centerX - projectedWidth, projectedY);
    context.lineTo(centerX + projectedWidth, projectedY);
    context.stroke();
  }
  for (let longitude = -60; longitude <= 60; longitude += 30) {
    const projectedWidth = Math.max(2, Math.abs(Math.sin(toRadians(longitude + rotation.y))) * radius);
    context.beginPath();
    context.ellipse(centerX, centerY, projectedWidth, radius, 0, 0, Math.PI * 2);
    context.stroke();
  }

  const highlight = context.createRadialGradient(
    centerX - radius * .38,
    centerY - radius * .42,
    radius * .04,
    centerX - radius * .12,
    centerY - radius * .1,
    radius * 1.05,
  );
  highlight.addColorStop(0, 'rgba(255, 255, 255, .24)');
  highlight.addColorStop(.24, 'rgba(134, 224, 232, .08)');
  highlight.addColorStop(.7, 'rgba(0, 0, 0, .08)');
  highlight.addColorStop(1, 'rgba(0, 0, 0, .64)');
  context.globalAlpha = 1;
  context.fillStyle = highlight;
  context.beginPath();
  context.arc(centerX, centerY, radius, 0, Math.PI * 2);
  context.fill();
  context.restore();

  context.save();
  context.translate(centerX, centerY);
  context.scale(1, verticalScale);
  context.translate(-centerX, -centerY);
  context.strokeStyle = 'rgba(172, 237, 242, .7)';
  context.lineWidth = 1.5;
  context.shadowColor = 'rgba(110, 216, 229, .46)';
  context.shadowBlur = 16;
  context.beginPath();
  context.arc(centerX, centerY, radius + 1, 0, Math.PI * 2);
  context.stroke();
  context.shadowBlur = 0;
  context.restore();
}

export default function InteractiveGlobe({ size = 420 }: { size?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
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
    const canvas = canvasRef.current;
    if (!canvas) return;

    const textureImage = new Image();
    const textureCanvas = document.createElement('canvas');
    let frame = 0;
    let disposed = false;
    let previousTime = performance.now();

    const draw = () => {
      const width = canvas.clientWidth || size;
      const height = canvas.clientHeight || size;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const pixelWidth = Math.round(width * pixelRatio);
      const pixelHeight = Math.round(height * pixelRatio);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      const context = canvas.getContext('2d');
      if (!context || !textureCanvas.width) return;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      drawGlobe(context, textureCanvas, width, height, rotationRef.current);
    };

    const animate = (time: number) => {
      const delta = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;
      const rotation = rotationRef.current;
      const velocity = velocityRef.current;

      if (!draggingRef.current && !reducedMotionRef.current) {
        rotation.y += (16 + velocity.x) * delta;
        rotation.x = clamp(rotation.x + velocity.y * delta, -25, 25);
        velocity.x *= Math.pow(.9, delta * 60);
        velocity.y *= Math.pow(.84, delta * 60);
      }

      draw();
      frame = window.requestAnimationFrame(animate);
    };

    textureImage.onload = () => {
      if (disposed) return;
      textureCanvas.width = textureImage.naturalWidth * 2;
      textureCanvas.height = textureImage.naturalHeight;
      const textureContext = textureCanvas.getContext('2d');
      if (!textureContext) return;
      textureContext.drawImage(textureImage, 0, 0);
      textureContext.drawImage(textureImage, textureImage.naturalWidth, 0);
      draw();
    };
    textureImage.src = '/images/world.jfif';
    window.addEventListener('resize', draw);
    frame = window.requestAnimationFrame(animate);

    return () => {
      disposed = true;
      textureImage.onload = null;
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', draw);
    };
  }, [size]);

  const updateRotation = (nextRotation: Rotation) => {
    rotationRef.current = nextRotation;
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
    updateRotation({
      x: clamp(rotationRef.current.x - deltaY * .3, -25, 25),
      y: rotationRef.current.y + deltaX * .45,
    });
    velocityRef.current = {
      x: clamp((deltaX * .45) / elapsed, -420, 420),
      y: clamp((-deltaY * .3) / elapsed, -220, 220),
    };
    lastPointerRef.current = { x: event.clientX, y: event.clientY, time: now };
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    draggingRef.current = false;
    setDragging(false);
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 24 : 12;
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    const horizontal = event.key === 'ArrowLeft' ? -step : event.key === 'ArrowRight' ? step : 0;
    const vertical = event.key === 'ArrowUp' ? -step * .6 : event.key === 'ArrowDown' ? step * .6 : 0;
    updateRotation({
      x: clamp(rotationRef.current.x + vertical, -25, 25),
      y: rotationRef.current.y + horizontal,
    });
  };

  return (
    <div
      className={`realistic-globe ${reducedMotion ? 'reduced-motion' : ''} ${dragging ? 'is-dragging' : ''}`}
      style={{ '--globe-size': `${size}px` } as React.CSSProperties}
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
      <canvas ref={canvasRef} className="globe-canvas" aria-hidden="true" />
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
