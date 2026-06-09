import { Suspense } from "react"
import { Canvas } from "@react-three/fiber"
import { OrbitControls, Preload, useGLTF } from "@react-three/drei"
import Canvasloader from "../Loader"


const Earth = () => {

  const earth = useGLTF("./planet/scene.glb")

  return (
    <primitive object={earth.scene}
      scale={5.0}
      position-y={0}
      rotation-x={0} />
  )
}

const EarthCanvas = () => {
  return (

    <Canvas shadows
      frameLoop="demand"
      gl={{ preserveDrawingBuffer: true }}
      camera={{

        fov: 45,
        near: 0.1,
        far: 200,
        position: [-4, 3, 6]

      }}
    >
      <ambientLight intensity={1.6} />
      <hemisphereLight intensity={0.6} groundColor="black" />
      <pointLight intensity={5} position={[0, 3, 0]} />
      <pointLight intensity={5} position={[0, 1, 5]} />

      <Suspense fallback={<Canvasloader />}>
        <OrbitControls
          autoRotate
          enableZoom={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />

        <Earth />

      </Suspense>

    </Canvas>
  )
}

export default EarthCanvas