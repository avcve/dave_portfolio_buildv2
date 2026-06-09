import { Suspense, useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Preload, useGLTF, useAnimations } from "@react-three/drei";
import Loader from "../Loader";

const Character = ({ isMobile }) => {
  const group = useRef();
  const { scene, animations } = useGLTF("/ace/Avcve.glb");
  const { actions } = useAnimations(animations, group);

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.8;
    }
  });

  useEffect(() => {
    if (actions && animations.length > 0) {
      actions[animations[0].name].play();
    }
  }, [actions, animations]);

  return (
    <group
      ref={group}
      scale={isMobile ? 3.6 : 2.4}
      position={isMobile ? [0, -0.2, 0] : [0, 0.5, 0]}
    >
      <primitive object={scene} />
      <ambientLight intensity={1.6} />
      <hemisphereLight intensity={0.6} groundColor="black" />
      {!isMobile && (
        <>
          <pointLight intensity={5} position={[0, 3, 0]} />
          <pointLight intensity={5} position={[0, 1, 5]} />
        </>
      )}
    </group>
  );
};

const CharacterCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    setIsMobile(mq.matches);
    const handler = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <div style={{ width: "100%", height: "100%", overflow: "hidden" }}>
      <Canvas
        dpr={[1, isMobile ? 1 : 2]}
        shadows={!isMobile}
        camera={{
          position: isMobile ? [0, -1, 6.0] : [0, -1, 5.5],
          fov: isMobile ? 40 : 30,
        }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          preserveDrawingBuffer: true,
        }}
      >
        <Suspense fallback={<Loader />}>
          <Character isMobile={isMobile} />
        </Suspense>
        <Preload all />
      </Canvas>
    </div>
  );
};

export default CharacterCanvas;