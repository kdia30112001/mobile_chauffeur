import { Bus } from 'lucide-react';
import { motion } from 'motion/react';

export function SplashScreen() {
  return (
    <div className="h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#007BFF] to-[#0056b3]">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <div className="bg-white rounded-full p-8 mb-6 shadow-xl inline-block">
          <Bus className="w-20 h-20 text-[#007BFF]" strokeWidth={2} />
        </div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-white mb-2"
        >
          YoonuBus Bi
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.9 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-white/90"
        >
          Chauffeur
        </motion.p>
      </motion.div>
    </div>
  );
}
