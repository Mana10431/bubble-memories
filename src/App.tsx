import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import Background from './components/Background';
import GiftBox from './components/GiftBox';
import BubbleItem from './components/BubbleItem';
import BubbleModal from './components/BubbleModal';
import MusicPlayer from './components/MusicPlayer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { useStore } from './store';
import { memories, categories } from './data/config';
import type { Category } from './types';

function App() {
  const isOpened = useStore((state) => state.isOpened);
  const selectMemory = useStore((state) => state.selectMemory);
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');

  const filteredMemories = useMemo(() => {
    if (activeCategory === 'all') return memories;
    return memories.filter((m) => m.category === activeCategory);
  }, [activeCategory]);

  const categoryMemories = useMemo(() => {
    return categories.map((cat) => ({
      ...cat,
      items: memories.filter((m) => m.category === cat.id),
    }));
  }, []);

  return (
    <ErrorBoundary>
      <div className="relative min-h-screen">
        <Background />

        {/* Gift Box Opening */}
        <AnimatePresence>
          {!isOpened && <GiftBox />}
        </AnimatePresence>

        {/* Main Content */}
        <AnimatePresence>
          {isOpened && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="relative z-10"
            >
              {/* Header */}
              <header className="text-center py-12 px-4">
                <motion.div
                  initial={{ y: -50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                >
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <Sparkles className="text-primary-400" size={28} />
                    <h1 className="text-4xl md:text-5xl font-bold gradient-text font-dancing">
                      泡泡回忆录
                    </h1>
                    <Sparkles className="text-primary-400" size={28} />
                  </div>
                  <p className="text-gray-600 text-lg max-w-md mx-auto">
                    每一份回忆都是一颗泡泡，承载着美好的时光
                  </p>
                </motion.div>

                {/* Category filter */}
                <motion.div
                  className="flex flex-wrap justify-center gap-2 mt-8"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 1 }}
                >
                  <button
                    onClick={() => setActiveCategory('all')}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                      activeCategory === 'all'
                        ? 'bg-primary-500 text-white shadow-lg'
                        : 'bg-white/70 text-gray-600 hover:bg-white'
                    }`}
                  >
                    全部
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        activeCategory === cat.id
                          ? 'bg-primary-500 text-white shadow-lg'
                          : 'bg-white/70 text-gray-600 hover:bg-white'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </motion.div>
              </header>

              {/* Content area */}
              <main className="px-4 pb-20 max-w-6xl mx-auto">
                {activeCategory === 'all' ? (
                  // Show all categories
                  <div className="space-y-16">
                    {categoryMemories.map((category, catIndex) => (
                      <motion.section
                        key={category.id}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.6, delay: catIndex * 0.1 }}
                      >
                        <div className="flex items-center gap-3 mb-6">
                          <div
                            className={`w-10 h-10 rounded-full bg-gradient-to-br ${category.gradient} flex items-center justify-center text-white`}
                          >
                            <span className="text-lg font-bold">
                              {category.name.charAt(0)}
                            </span>
                          </div>
                          <h2 className="text-2xl font-bold text-gray-800">
                            {category.name}
                          </h2>
                          <div className="flex-1 h-px bg-gradient-to-r from-gray-200 to-transparent" />
                        </div>

                        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
                          {category.items.map((memory, index) => (
                            <BubbleItem
                              key={memory.id}
                              memory={memory}
                              index={index}
                              onClick={() => selectMemory(memory)}
                            />
                          ))}
                        </div>
                      </motion.section>
                    ))}
                  </div>
                ) : (
                  // Show single category
                  <motion.div
                    className="flex flex-wrap justify-center gap-6 md:gap-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    {filteredMemories.map((memory, index) => (
                      <BubbleItem
                        key={memory.id}
                        memory={memory}
                        index={index}
                        onClick={() => selectMemory(memory)}
                      />
                    ))}
                  </motion.div>
                )}
              </main>

              {/* Footer */}
              <footer className="text-center py-8 text-gray-400 text-sm">
                <div className="flex items-center justify-center gap-1">
                  <span>用</span>
                  <Heart size={14} className="text-primary-400 fill-primary-400" />
                  <span>制作 - 献给最亲爱的父亲</span>
                </div>
              </footer>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Modal */}
        <BubbleModal />

        {/* Music Player */}
        <MusicPlayer />
      </div>
    </ErrorBoundary>
  );
}

export default App;
