import { motion } from 'framer-motion';
import { useState } from 'react';
import type { Memory } from '../types';
import LazyImage from './LazyImage';

interface BubbleItemProps {
  memory: Memory;
  index: number;
  onClick: () => void;
}

export default function BubbleItem({ memory, index, onClick }: BubbleItemProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Generate random bubble-like position
  const randomX = Math.sin(index * 1.5) * 30;
  const randomDelay = index * 0.1;
  const randomDuration = 4 + Math.random() * 2;

  return (
    <motion.div
      className="relative cursor-pointer group"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        delay: randomDelay,
        type: 'spring',
        stiffness: 200,
        damping: 20,
      }}
      whileHover={{ scale: 1.1, zIndex: 10 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={onClick}
      style={{
        transform: `translateX(${randomX}px)`,
      }}
    >
      {/* Floating animation */}
      <motion.div
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          duration: randomDuration,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {/* Bubble container */}
        <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden shadow-lg border-4 border-white/50">
          <LazyImage
            src={memory.image}
            alt={memory.title}
            className="w-full h-full"
          />

          {/* Hover overlay */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-white font-bold text-sm md:text-base truncate">
              {memory.title}
            </h3>
            <p className="text-white/80 text-xs truncate mt-1">
              {memory.description}
            </p>
          </motion.div>

          {/* Bubble shine effect */}
          <div className="absolute top-2 left-2 w-8 h-8 bg-white/30 rounded-full filter blur-sm" />
        </div>

        {/* Title below bubble */}
        <motion.p
          className="text-center mt-2 text-sm font-medium text-gray-700 truncate px-2"
          animate={{ opacity: isHovered ? 1 : 0.7 }}
        >
          {memory.title}
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
