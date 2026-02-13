import { Canvas } from "@react-three/fiber"
import { Suspense } from "react"
import Scene from "./Scene"
import HeroText from "./HeroText"

export default function Hero() {
  return (
    <div
      style={{
        height: "100vh",
        background: "#050505",
        position: "relative",
        overflow: "hidden"
      }}
    >
      {/* TEXT LAYER (BEHIND) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 1
        }}
      >
        <HeroText />
      </div>

      {/* CANVAS LAYER (ABOVE TEXT) */}
      <Canvas
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2
        }}
        camera={{ position: [0, 0, 10], fov: 30 }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  )
}
