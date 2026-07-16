import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-white dark:bg-secondary-950"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div className="flex flex-col items-center gap-5">
            <motion.div
              className="text-2xl font-heading font-bold tracking-tight text-secondary-900 dark:text-white"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              SK<span className="text-primary-500">.</span>
            </motion.div>
            <div className="h-[2px] w-40 overflow-hidden rounded-full bg-secondary-900/10 dark:bg-white/10">
              <motion.div
                className="h-full w-1/3 rounded-full bg-gradient-to-r from-primary-500 to-accent-400"
                animate={{ x: ["-100%", "220%"] }}
                transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
