'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

// Three.js paketi büyük olduğu için sayfa etkileşime geçtikten sonra yüklenir;
// LCP ve TBT'yi etkilemez.
const Scene = dynamic(() => import('./Scene'), { ssr: false });

export default function Background3D() {
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [quality, setQuality] = useState<'high' | 'low'>('high');

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const mem = (navigator as unknown as { deviceMemory?: number }).deviceMemory;
    setQuality(coarse || (mem !== undefined && mem <= 4) ? 'low' : 'high');

    let idleId: number | undefined;
    let timeoutId: number | undefined;
    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(() => setReady(true), { timeout: 2500 });
    } else {
      timeoutId = window.setTimeout(() => setReady(true), 400);
    }
    return () => {
      if (idleId !== undefined && typeof window.cancelIdleCallback === 'function') {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
      {/* Statik zemin: 3D yüklenene kadar ve reduced-motion tercihinde görünür */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(0,255,65,0.07), transparent 60%),' +
            'radial-gradient(ellipse 80% 45% at 50% 100%, rgba(0,255,65,0.05), transparent 60%)'
        }}
      />
      {ready && !reduced && <Scene quality={quality} />}
    </div>
  );
}
