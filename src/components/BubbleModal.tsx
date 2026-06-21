import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, MapPin, Calendar } from 'lucide-react';
import { useStore } from '../store';
import LazyImage from './LazyImage';

export default function BubbleModal() {
  const selectedMemory = useStore((state) => state.selectedMemory);
  const selectMemory = useStore((state) => state.selectMemory);

  const handleClose = () => {
    selectMemory(null);
  };

  return (
    <AnimatePresence>
      {selectedMemory && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal content */}
          <motion.div
            className="relative bg-white rounded-3xl overflow-hidden shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
            initial={{ scale: 0.5, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.5, opacity: 0, y: 50 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/30 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/50 transition-colors"
            >
              <X size={20} />
            </button>

            {/* Image */}
            <div className="relative h-64 md:h-80">
              <LazyImage
                src={selectedMemory.image}
                alt={selectedMemory.title}
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">
                    {selectedMemory.title}
                  </h2>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    {selectedMemory.date && (
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        <span>{selectedMemory.date}</span>
                      </div>
                    )}
                    {selectedMemory.location && (
                      <div className="flex items-center gap-1">
                        <MapPin size={14} />
                        <span>{selectedMemory.location}</span>
                      </div>
                    )}
                  </div>
                </div>
                <motion.button
                  className="p-2 rounded-full bg-primary-50 text-primary-500 hover:bg-primary-100 transition-colors"
                  whileTap={{ scale: 0.9 }}
                >
                  <Heart size={20} />
                </motion.button>
              </div>

              <p className="text-gray-600 leading-relaxed">
                {selectedMemory.description}
              </p>

              {/* Category tag */}
              <div className="mt-4 flex items-center gap-2">
                <span className="px-3 py-1 bg-primary-100 text-primary-600 rounded-full text-sm font-medium">
                  {selectedMemory.category === 'childhood' && '童年时光'}
                  {selectedMemory.category === 'family' && '家庭温馨'}
                  {selectedMemory.category === 'travel' && '旅行足迹'}
                  {selectedMemory.category === 'warm' && '温暖瞬间'}
                  {selectedMemory.category === 'world' && '大千世界'}
                  {selectedMemory.category === 'dog' && '萌宠陪伴'}
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
