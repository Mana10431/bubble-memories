import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Heart, Sparkles } from 'lucide-react';
import { useStore } from '../store';
import { useSound } from '../hooks/useSound';
import { giftOpenSound } from '../data/config';

export default function OpeningEffect() {
  const [stage, setStage] = useState<'initial' | 'opening' | 'opened'>('initial');
  const [showHearts, setShowHearts] = useState(false);
  const setOpened = useStore((state) => state.setOpened);
  const { play } = useSound(giftOpenSound);

  useEffect(() => {
    if (stage === 'opening') {
      const timer = setTimeout(() => {
        setStage('opened');
        setOpened(true);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [stage, setOpened]);

  const handleOpen = () => {
    setStage('opening');
    play();
    setShowHearts(true);
  };

  return (
    <AnimatePresence>
      {stage !== 'opened' && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-primary-100 via-secondary-100 to-blue-100"
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        >
          {/* Floating hearts */}
          {showHearts && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute"
                  initial={{
                    x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                    y: typeof window !== 'undefined' ? window.innerHeight : 800,
                    scale: 0,
                  }}
                  animate={{
                    y: -100,
                    scale: [0, 1, 0.5],
                    opacity: [0, 1, 0],
                  }}
                  transition={{
                    duration: 3,
                    delay: Math.random() * 2,
                    ease: 'easeOut',
                  }}
                >
                  <Heart
                    className="text-primary-400 fill-primary-400"
                    size={Math.random() * 30 + 10}
                  />
                </motion.div>
              ))}
            </div>
          )}

          {/* Gift box */}
          <motion.div
            className="relative cursor-pointer"
            onClick={handleOpen}
            animate={
              stage === 'opening'
                ? {
                    scale: [1, 1.2, 0],
                    rotate: [0, 10, -10, 0],
                  }
                : {
                    scale: [1, 1.05, 1],
                  }
            }
            transition={
              stage === 'opening'
                ? { duration: 2, ease: 'easeInOut' }
                : { duration: 2, repeat: Infinity, ease: 'easeInOut' }
            }
          >
            {/* Glow effect */}
            <motion.div
              className="absolute inset-0 bg-primary-300 rounded-full filter blur-3xl"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            {/* Gift box content */}
            <div className="relative flex flex-col items-center gap-6">
              <motion.div
                className="relative"
                animate={
                  stage === 'initial'
                    ? { y: [0, -10, 0] }
                    : {}
                }
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <Gift size={120} className="text-primary-500" />
                <motion.div
                  className="absolute -top-2 -right-2"
                  animate={{ rotate: [0, 20, -20, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Sparkles size={32} className="text-yellow-400" />
                </motion.div>
              </motion.div>

              {stage === 'initial' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-center"
                >
                  <h1 className="text-3xl font-bold text-gray-800 mb-2 font-dancing">
                    泡泡回忆录
                  </h1>
                  <p className="text-gray-600 mb-4">一份特别的礼物，献给最亲爱的父亲</p>
                  <motion.button
                    className="px-8 py-3 bg-primary-500 text-white rounded-full font-medium shadow-lg hover:bg-primary-600 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    点击开启
                  </motion.button>
                </motion.div>
              )}

              {stage === 'opening' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center"
                >
                  <motion.p
                    className="text-2xl font-bold text-primary-600 font-dancing"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    开启中...
                  </motion.p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
