import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';

const Stars = () => {
  const pointsRef = useRef();
  const positions = useMemo(() => {
    const count = 1400;
    const values = new Float32Array(count * 3);
    for (let i = 0; i < values.length; i += 1) {
      values[i] = (Math.random() - 0.5) * 2.4;
    }
    return values;
  }, []);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.x -= delta / 18;
    pointsRef.current.rotation.y -= delta / 24;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={pointsRef} positions={positions} stride={3} frustumCulled>
        <PointMaterial transparent color="#00f2ff" size={0.002} sizeAttenuation depthWrite={false} />
      </Points>
    </group>
  );
};

const CanvasBackground = () => (
  <div className="canvas-container print:hidden fixed inset-0 pointer-events-none -z-10" aria-hidden="true">
    <Canvas camera={{ position: [0, 0, 1] }} dpr={[1, 1.25]} gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}>
      <React.Suspense fallback={null}>
        <Stars />
      </React.Suspense>
    </Canvas>
  </div>
);

export default CanvasBackground;
