import React from "react";
import { motion } from "framer-motion";
 
export const ParticlesBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {/* Soft warm light yellow base background */}
      <div className="absolute inset-0 bg-gradient-to-tr from-cream-100 via-cream-50 to-warm-yellow/15" />
       
      {/* Floating Blur Blobs */}
      <motion.div
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -30, 50, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[10%] left-[5%] w-[350px] h-[350px] md:w-[500px] md:h-[500px] rounded-full bg-[#FFFBEB] opacity-[0.5] blur-[120px] -z-10"
      />
 
      <motion.div
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 60, -40, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[15%] right-[5%] w-[300px] h-[300px] md:w-[450px] md:h-[450px] rounded-full bg-[#EFECE1] opacity-[0.4] blur-[140px] -z-10"
      />
 
      <motion.div
        animate={{
          x: [0, 30, -30, 0],
          y: [0, 40, 30, 0],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[40%] left-[40%] w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full bg-[#FFF9C4] opacity-[0.25] blur-[110px] -z-10"
      />
    </div>
  );
};
 
export default ParticlesBackground;
