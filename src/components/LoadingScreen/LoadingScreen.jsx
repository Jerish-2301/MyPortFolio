// src/components/LoadingScreen/LoadingScreen.jsx
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          {/* Animated logo */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            style={{ textAlign: 'center' }}
          >
            <motion.div
              style={{
                fontSize: '3rem',
                fontWeight: 900,
                fontFamily: 'Inter, Poppins, sans-serif',
                background: 'linear-gradient(135deg, #3b82f6, #06b6d4, #a855f7)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                letterSpacing: '-0.05em',
                lineHeight: 1,
              }}
              animate={{ opacity: [1, 0.7, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              JM
            </motion.div>
            <motion.p
              style={{
                marginTop: '0.5rem',
                fontSize: '0.9rem',
                color: 'var(--text-secondary)',
                fontFamily: 'Inter, sans-serif',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
              }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              Jerish M — Portfolio
            </motion.p>
          </motion.div>

          {/* Loading ring */}
          <motion.div
            className="loading-ring"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          />

          {/* Progress dots */}
          <motion.div
            style={{ display: 'flex', gap: '0.5rem' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: 'var(--gradient-main)',
                }}
                animate={{ y: [0, -12, 0], opacity: [0.4, 1, 0.4] }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  delay: i * 0.15,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
