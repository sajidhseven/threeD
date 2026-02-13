import { useRef, useEffect } from "react"
import { useFrame, useThree } from "@react-three/fiber"
import * as THREE from "three"
import { Water } from "three/examples/jsm/objects/Water"

export default function WaterPlane() {
  const ref = useRef()
  const { scene } = useThree()

  useEffect(() => {
    const waterGeometry = new THREE.PlaneGeometry(100, 100)

    const water = new Water(waterGeometry, {
      textureWidth: 1024,
      textureHeight: 1024,
      waterNormals: new THREE.TextureLoader().load(
        "https://threejs.org/examples/textures/waternormals.jpg",
        (texture) => {
          texture.wrapS = texture.wrapT = THREE.RepeatWrapping
        }
      ),
      sunDirection: new THREE.Vector3(5, 10, 5).normalize(),
      sunColor: 0xffffff,
      waterColor: 0x00ccff, // Cyan/Blue for better visibility
      distortionScale: 3.7,
      fog: false,
    })

    water.rotation.x = -Math.PI / 2
    water.position.y = -2.2

    ref.current = water
    scene.add(water)

    return () => {
      scene.remove(water)
      if (water.geometry) water.geometry.dispose()
    }
  }, [scene])

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.material.uniforms["time"].value += delta

      const { pointer } = state

      // Target rotations for tilt effect
      const targetRotX = -Math.PI / 2 - (pointer.y * 0.05)
      const targetRotZ = -(pointer.x * 0.05)

      // Target positions for parallax effect
      // Base Y is -2.2. Allow slight movement up/down/left/right
      const targetPosX = pointer.x * 0.5
      const targetPosY = -2.2 + (pointer.y * 0.2)

      // Smooth interpolation using lerp
      ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, targetRotX, 0.1)
      ref.current.rotation.z = THREE.MathUtils.lerp(ref.current.rotation.z, targetRotZ, 0.1)

      ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, targetPosX, 0.1)
      ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, targetPosY, 0.1)
    }
  })

  return null
}
