import { useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"

export default function Particles() {
  const points = useRef()

  const particles = useMemo(() => {
    const count = 1500
    const positions = new Float32Array(count * 3)

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 40
      positions[i * 3 + 1] = (Math.random() - 0.5) * 40
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40
    }

    return positions
  }, [])

  useFrame((state) => {
    points.current.rotation.y = state.clock.elapsedTime * 0.02
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={particles}
          count={particles.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.03} opacity={0.5} transparent />
    </points>
  )
}
