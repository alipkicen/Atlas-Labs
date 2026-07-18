import { useRef } from 'react';
import { useCursor } from '../hooks/useCursor.js';

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  useCursor(dotRef, ringRef);

  return (
    <>
      <div id="cur-dot" ref={dotRef}></div>
      <div id="cur-ring" ref={ringRef}></div>
    </>
  );
}
