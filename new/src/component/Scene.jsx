import { useRef, useEffect } from "react"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import { useGLTF, Environment, useScroll } from "@react-three/drei"
import { EffectComposer, Bloom } from "@react-three/postprocessing"
import Particles from "./Particles"
import WaterPlane from "./WaterPlane"

export default function Scene() {
    const modelRef = useRef()
    const { scene: statueScene } = useGLTF("/models/lib.glb")


    useEffect(() => {
        statueScene.traverse((child) => {
            if (child.isMesh) {
                child.material = new THREE.MeshStandardMaterial({
                    color: "#1a1a1a",
                    roughness: 0.15,
                    metalness: 0.8,
                    envMapIntensity: 1
                })
                child.castShadow = true
                child.receiveShadow = true
            }
        })
    }, [statueScene])

    useFrame((state) => {
        const t = state.clock.getElapsedTime()

        // Slight rotation for statue
        if (modelRef.current) {
            modelRef.current.rotation.y = Math.sin(t * 0.2) * 0.2
        }
    })

    return (
        <>

            <fog attach="fog" args={["#000000", 8, 25]} />

            <spotLight
                position={[5, 10, 5]}
                intensity={2}
                angle={0.3}
                penumbra={1}
            />
            <ambientLight intensity={0.3} />

            {/* Statue */}
            <primitive
                ref={modelRef}
                object={statueScene}
                scale={15.5}
                position={[0, -2, 0]}
            />

            {/* Particles */}
            <Particles />
            {/* <WaterPlane /> */}

            {/* Environment */}
            <Environment preset="city" />

            {/* Cinematic Bloom */}
            <EffectComposer>
                <Bloom intensity={1.2} luminanceThreshold={0.3} />
            </EffectComposer>


        </>
    )
}
