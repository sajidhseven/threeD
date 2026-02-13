import { Canvas } from "@react-three/fiber"
import { Suspense } from "react"
import { Environment, OrbitControls, useGLTF, Center } from "@react-three/drei"
import { motion } from "framer-motion"

// 3D Scene Component
function ProfileScene() {
    const { scene } = useGLTF("/models/lambo.glb")

    return (
        <>
            <Environment preset="city" />
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
            <Center>
                <primitive
                    object={scene}
                    scale={0.7}
                    rotation={[0, 0.5, 0]}
                    position={[0, 0, 0]} // Center will handle position, but good to reset
                />
            </Center>
            <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
        </>
    )
}

export default function Profile() {
    return (
        <section style={{
            height: "100vh",
            width: "100%",
            display: "flex",
            backgroundColor: "#050505",
            position: "relative",
            overflow: "hidden"
        }}>
            {/* Left Side: 3D Model */}
            <div style={{ flex: 1, height: "100%", position: "relative" }}>
                <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                    <Suspense fallback={null}>
                        <ProfileScene />
                    </Suspense>
                </Canvas>
            </div>

            {/* Right Side: Text Content */}
            <div style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "flex-start",
                padding: "5rem",
                color: "white",
                zIndex: 10
            }}>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{
                        fontSize: "6rem",
                        fontWeight: "900",
                        lineHeight: "0.9",
                        margin: 0,
                        letterSpacing: "-2px",
                        color: "#fff"
                    }}
                >
                    Hey! I'm
                </motion.h2>

                <motion.h1
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    style={{
                        fontSize: "6rem",
                        fontWeight: "900",
                        lineHeight: "0.9",
                        margin: 0,
                        letterSpacing: "-2px",
                        color: "#fff"
                    }}
                >
                    Sajidh<br />Mohammad
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    style={{
                        fontSize: "1.5rem",
                        fontWeight: "300",
                        marginTop: "2rem",
                        lineHeight: "1.5",
                        color: "#ccc",
                        maxWidth: "80%"
                    }}
                >
                    I'm a designer and developer based in India
                </motion.p>
            </div>
        </section>
    )
}
