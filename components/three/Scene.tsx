'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

type Quality = 'high' | 'low';

/* ─── Piksel haritaları: her karakter paletten bir küp rengi ────────────
   G parlak yeşil · B açık · M orta · D sönük · K koyu · S beyaza yakın
   A amber · . boş                                                       */

const PALETTE: Record<string, string> = {
  G: '#00ff41',
  B: '#7dffa0',
  M: '#3fcf62',
  D: '#1e7a34',
  K: '#0b3d1c',
  S: '#b6ffc6',
  A: '#ffb000'
};

// Disket (sağ üst köşesi kesik, üstte metal sürgü, altta etiket)
const FLOPPY = [
  'KKKKKKKKK..',
  'KKDDSSSDDK.',
  'KKDDSKSDDKK',
  'KKDDSKSDDDK',
  'KKDDSSSDDDK',
  'KKKKKKKKKKK',
  'KDSSSSSSSDK',
  'KDSMMMMMSDK',
  'KDSSSSSSSDK',
  'KDSMMMMMSDK',
  'KDSSSSSSSDK',
  'KKKKKKKKKKK'
];

// CRT monitör (ekranda yeşil komut istemi, altta ayak)
const CRT = [
  'KKKKKKKKKKKKK',
  'KDDDDDDDDDDDK',
  'KDMMMMMMMMMDK',
  'KDMGMMMMMMMDK',
  'KDMMGMMMMMMDK',
  'KDMGMMGGGMMDK',
  'KDMMMMMMMMMDK',
  'KDDDDDDDDDDDK',
  'KKKKKKKKKKKKK',
  '.....KKK.....',
  '...KKKKKKK...'
];

// Mouse (iki tuş + tekerlek)
const MOUSE = [
  '.KKKKK.',
  'KDDKDDK',
  'KDDGDDK',
  'KDDKDDK',
  'KKKKKKK',
  'KDDDDDK',
  'KDDDDDK',
  'KDDDDDK',
  '.KDDDK.',
  '..KKK..'
];

// İşlemci çipi (dört yanda bacaklar, ortada çekirdek)
const CHIP = [
  '.D.D.D.D.D.',
  '.KKKKKKKKK.',
  'DKKMMMMMKKD',
  '.KKMGGGMKK.',
  'DKKMGGGMKKD',
  '.KKMGGGMKK.',
  'DKKMMMMMKKD',
  '.KKKKKKKKK.',
  'DKKKKKKKKKD',
  '.KKKKKKKKK.',
  '.D.D.D.D.D.'
];

// Klavye
const KEYBOARD = [
  'KKKKKKKKKKKKKK',
  'KDMDMDMDMDMDMK',
  'KMDMDMDMDMDMDK',
  'KDMDMDMDMDMDMK',
  'KDDDMMMMMMDDDK',
  'KKKKKKKKKKKKKK'
];

/* ─── Yardımcılar ─────────────────────────────────────────────────── */

function useScrollProgress() {
  const progress = useRef(0);
  useEffect(() => {
    let max = 1;
    const onScroll = () => {
      progress.current = Math.min(1, window.scrollY / max);
    };
    const recalc = () => {
      max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      onScroll();
    };
    recalc();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', recalc);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', recalc);
    };
  }, []);
  return progress;
}

function useMouse() {
  const mouse = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);
  return mouse;
}

/* ─── Voxel nesne: piksel haritasını instanced küplere çevirir ──────── */

function Voxel({
  rows,
  pixel = 0.22,
  position,
  rotation,
  opacity = 1
}: {
  rows: string[];
  pixel?: number;
  position: [number, number, number];
  rotation?: [number, number, number];
  opacity?: number;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);

  const cells = useMemo(() => {
    const out: { x: number; y: number; color: THREE.Color }[] = [];
    const h = rows.length;
    rows.forEach((row, ry) => {
      Array.from(row).forEach((ch, cx) => {
        const hex = PALETTE[ch];
        if (hex) out.push({ x: cx, y: h - 1 - ry, color: new THREE.Color(hex) });
      });
    });
    return out;
  }, [rows]);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const m = new THREE.Matrix4();
    const w = rows[0].length;
    const h = rows.length;
    cells.forEach((cell, i) => {
      m.setPosition((cell.x - w / 2) * pixel, (cell.y - h / 2) * pixel, 0);
      mesh.setMatrixAt(i, m);
      mesh.setColorAt(i, cell.color);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [cells, pixel, rows]);

  return (
    <instancedMesh
      ref={ref}
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      args={[undefined as any, undefined as any, cells.length]}
      position={position}
      rotation={rotation}
    >
      <boxGeometry args={[pixel * 0.94, pixel * 0.94, pixel * 0.94]} />
      <meshBasicMaterial
        toneMapped={false}
        transparent={opacity < 1}
        opacity={opacity}
      />
    </instancedMesh>
  );
}

/* ─── Sahne parçaları ────────────────────────────────────────────── */

function FloatingHardware({
  quality,
  scroll
}: {
  quality: Quality;
  scroll: React.MutableRefObject<number>;
}) {
  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!group.current) return;
    const p = scroll.current;
    // Scroll ile tüm donanım hafifçe döner ve yukarı süzülür
    group.current.rotation.y = p * Math.PI * 0.5;
    group.current.position.y = p * 3.2;
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      p * 0.25,
      2,
      delta
    );
  });

  const speed = quality === 'high' ? 1.3 : 0.9;

  // Mobilde (low) nesneler ekran kenarlarına ve uzağa taşınır, küçülür ve
  // yarı saydamlaşır — dar ekranda metinle çakışmasınlar diye.
  const low = quality === 'low';
  const opacity = low ? 0.5 : 1;
  const layout = low
    ? {
        crt: { pos: [-2.6, 4, -6.5], px: 0.15 },
        floppy: { pos: [2.6, 3.8, -6.5], px: 0.13 },
        mouse: { pos: [2.5, -5, -6.5], px: 0.12 },
        chip: { pos: [-2.6, -4.8, -6.5], px: 0.13 },
        keyboard: { pos: [0, -6.8, -8], px: 0.15 }
      }
    : {
        crt: { pos: [-5.6, 1.8, -3], px: 0.22 },
        floppy: { pos: [5.4, 1.9, -2.6], px: 0.18 },
        mouse: { pos: [5.2, -2.6, -3.2], px: 0.17 },
        chip: { pos: [-5.2, -2.8, -3.6], px: 0.18 },
        keyboard: { pos: [0.5, -3.4, -5], px: 0.22 }
      };

  return (
    <group ref={group}>
      <Float speed={speed} rotationIntensity={0.35} floatIntensity={0.8}>
        <Voxel
          rows={CRT}
          pixel={layout.crt.px}
          position={layout.crt.pos as [number, number, number]}
          rotation={[0.05, 0.5, 0]}
          opacity={opacity}
        />
      </Float>
      <Float speed={speed * 1.1} rotationIntensity={0.45} floatIntensity={1}>
        <Voxel
          rows={FLOPPY}
          pixel={layout.floppy.px}
          position={layout.floppy.pos as [number, number, number]}
          rotation={[0.1, -0.4, 0.1]}
          opacity={opacity}
        />
      </Float>
      <Float speed={speed * 0.9} rotationIntensity={0.4} floatIntensity={0.9}>
        <Voxel
          rows={MOUSE}
          pixel={layout.mouse.px}
          position={layout.mouse.pos as [number, number, number]}
          rotation={[0, -0.6, -0.1]}
          opacity={opacity}
        />
      </Float>
      <Float speed={speed * 1.2} rotationIntensity={0.5} floatIntensity={1.1}>
        <Voxel
          rows={CHIP}
          pixel={layout.chip.px}
          position={layout.chip.pos as [number, number, number]}
          rotation={[0.2, 0.7, 0]}
          opacity={opacity}
        />
      </Float>
      <Float speed={speed * 0.8} rotationIntensity={0.3} floatIntensity={0.7}>
        <Voxel
          rows={KEYBOARD}
          pixel={layout.keyboard.px}
          position={layout.keyboard.pos as [number, number, number]}
          rotation={[0.4, 0.2, 0]}
          opacity={opacity}
        />
      </Float>
    </group>
  );
}

// Ufka akan retro grid zemini
function RetroGrid({ scroll }: { scroll: React.MutableRefObject<number> }) {
  const ref = useRef<THREE.GridHelper>(null);
  useFrame((state) => {
    if (!ref.current) return;
    // Hücre boyu 1: z konumunu mod 1 kaydırarak sonsuz akış hissi
    ref.current.position.z = (state.clock.elapsedTime * 0.8) % 1;
    ref.current.position.y = -4.4 - scroll.current * 1.5;
  });
  return (
    <gridHelper
      ref={ref}
      args={[90, 90, '#00ff41', '#0b3d1c']}
      position={[0, -4.4, 0]}
    />
  );
}

// Yeşil "veri tozu" parçacıkları
function Particles({
  count,
  scroll
}: {
  count: number;
  scroll: React.MutableRefObject<number>;
}) {
  const ref = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const shades = [
      new THREE.Color('#00ff41'),
      new THREE.Color('#3fcf62'),
      new THREE.Color('#b6ffc6'),
      new THREE.Color('#1e7a34')
    ];
    for (let i = 0; i < count; i++) {
      const r = 7 + Math.random() * 12;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.7;
      pos[i * 3 + 2] = r * Math.cos(phi) - 5;
      const c = shades[Math.floor(Math.random() * shades.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.015;
    ref.current.position.y = scroll.current * 2;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function CameraRig({
  quality,
  mouse
}: {
  quality: Quality;
  mouse: React.MutableRefObject<{ x: number; y: number }>;
}) {
  useFrame((state, delta) => {
    if (quality === 'low') return; // mobilde paralaks yok
    const damp = 1 - Math.exp(-delta * 3);
    state.camera.position.x += (mouse.current.x * 0.5 - state.camera.position.x) * damp;
    state.camera.position.y +=
      (0.4 + mouse.current.y * 0.3 - state.camera.position.y) * damp;
    state.camera.lookAt(0, 0, -2);
  });
  return null;
}

export default function Scene({ quality }: { quality: Quality }) {
  const scroll = useScrollProgress();
  const mouse = useMouse();
  const particleCount = quality === 'high' ? 900 : 350;

  return (
    <Canvas
      dpr={quality === 'high' ? [1, 1.75] : [1, 1.25]}
      camera={{ position: [0, 0.4, 9], fov: 50 }}
      gl={{
        alpha: true,
        antialias: false, // piksel estetiği: kenar yumuşatma kapalı
        powerPreference: 'high-performance'
      }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <fog attach="fog" args={['#010401', 9, 32]} />
      <FloatingHardware quality={quality} scroll={scroll} />
      <RetroGrid scroll={scroll} />
      <Particles count={particleCount} scroll={scroll} />
      <CameraRig quality={quality} mouse={mouse} />
    </Canvas>
  );
}
