import { motion } from "framer-motion"

export default function HeroText() {
  return (
    <motion.h1
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.5 }}
      style={{
        fontSize: "10vw",
        color: "rgba(255, 255, 255, 0.08)", // subtle background text
        textAlign: "center",
        fontWeight: "800",
        letterSpacing: "-0.02em",
        pointerEvents: "none",
        lineHeight: "0.9"
      }}
    >
      CREATIVE
      <br />
      ENGINEERING
    </motion.h1>
  )
}
