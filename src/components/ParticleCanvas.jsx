import { useRef } from 'react';
import { useParticles } from '../hooks/useParticles.js';

export default function ParticleCanvas() {
  const canvasRef = useRef(null);
  useParticles(canvasRef);

  return <canvas id="particle-canvas" ref={canvasRef}></canvas>;
}
