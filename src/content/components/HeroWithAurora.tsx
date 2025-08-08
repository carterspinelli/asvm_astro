import { motion } from "framer-motion";
import { AuroraBackground } from "./ui/aurora-background";

export const HeroWithAurora = ({ children }: { children: any }) => {
  return (
    <AuroraBackground className="min-h-screen">
      <motion.div
        initial={{ opacity: 0.0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="relative w-full"
      >
        {children}
      </motion.div>
    </AuroraBackground>
  );
};