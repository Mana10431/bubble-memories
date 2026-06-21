import { motion } from 'framer-motion';
import { Gift, Heart } from 'lucide-react';
import { useStore } from '../store';
import { useSound } from '../hooks/useSound';
import { giftOpenSound } from '../data/config';

export default function GiftBox() {
  const isOpened = useStore((state) => state.isOpened);
  const setOpened = useStore((state) => state.setOpened);
  const { play } = useSound(giftOpenSound);

  const handleOpen = () => {
    play();
    setOpened(true);
  };

  if (isOpened) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-primary-100 via-secondary-100 to-blue-100"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="relative cursor-pointer"
        onClick={handleOpen}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        {/* Glow effect */}
        <motion.div
          className="absolute inset-0 bg-primary-300 rounded-full filter blur-3xl opacity-50"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        <div className="relative flex flex-col items-center gap-6">
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Gift size={100} className="text-primary-500" />
          </motion.div>

          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h1 className="text-4xl font-bold text-gray-800 mb-2 font-dancing">
              泡泡回忆录
            </h1>
            <p className="text-gray-600 mb-6">一份特别的礼物，献给最亲爱的父亲</p>
            <motion.button
              className="px-8 py-3 bg-primary-500 text-white rounded-full font-medium shadow-lg hover:bg-primary-600 transition-colors flex items-center gap-2 mx-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Heart size={20} className="fill-white" />
              点击开启
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
