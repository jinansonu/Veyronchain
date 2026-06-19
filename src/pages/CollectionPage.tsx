import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useParams } from 'react-router-dom';
import { useProducts, Product } from '../hooks/useFirebaseProducts';

const categoryMap: Record<string, string> = {
  'chains': 'Chains',
  'rings': 'Rings',
  'bracelets': 'Bracelets',
  'earrings': 'Earrings',
  'watches': 'Watches',
  'teeth-clips': 'Teeth Clips'
};

const categories = ['all', 'chains', 'rings', 'bracelets', 'earrings', 'watches', 'teeth-clips'];
const genders = ['All', 'Men', 'Women'];

export default function CollectionPage() {
  const { categoryId } = useParams();
  const [genderFilter, setGenderFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState(categoryId || 'all');
  
  const { products, loading } = useProducts(categoryFilter, genderFilter);
  
  return (
    <div className="pt-32 pb-24 px-10 md:px-20 max-w-[2000px] mx-auto bg-cream min-h-screen">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mb-16 text-center"
      >
        <span className="font-label-caps text-xs tracking-[0.3em] text-sage mb-6 block">EXPLORE COLLECTION</span>
        <h1 className="font-headline-lg text-5xl md:text-7xl uppercase text-espresso">
          {categoryFilter === 'all' ? 'All Collections' : categoryMap[categoryFilter] || categoryFilter}
        </h1>
      </motion.div>

      {/* Filters */}
      <div className="mb-16 flex flex-col md:flex-row items-center justify-center gap-8 border-y border-divider py-6">
        <div className="flex items-center gap-6">
          <span className="font-label-caps text-[10px] tracking-[0.2em] text-espresso/50">GENDER</span>
          <div className="flex gap-4">
            {genders.map(g => (
              <button 
                key={g}
                onClick={() => setGenderFilter(g)}
                className={`font-label-caps text-[11px] tracking-widest uppercase transition-colors ${genderFilter === g ? 'text-sage border-b border-sage' : 'text-espresso/70 hover:text-espresso'}`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>
        <div className="hidden md:block w-px h-8 bg-divider" />
        <div className="flex items-center flex-wrap justify-center gap-x-6 gap-y-4">
          <span className="font-label-caps text-[10px] tracking-[0.2em] text-espresso/50 w-full md:w-auto text-center">CATEGORY</span>
          {categories.map(c => (
            <button 
              key={c}
              onClick={() => setCategoryFilter(c)}
              className={`font-label-caps text-[11px] tracking-widest uppercase transition-colors ${categoryFilter === c ? 'text-sage border-b border-sage' : 'text-espresso/70 hover:text-espresso'}`}
            >
              {c === 'all' ? 'All' : c.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="flex justify-center items-center py-32">
          <div className="w-16 h-16 border-t-2 border-espresso rounded-full animate-spin"></div>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center font-body-lg text-espresso/60 py-32">
          No pieces found matching your criteria.
        </div>
      ) : (
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-12 lg:gap-16"
        >
          <AnimatePresence>
            {products.map((product) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                key={product.id}
              >
                <Link to={`/products/${product.id}`} className="group block cursor-pointer">
                  <div className="bg-white aspect-[4/5] overflow-hidden mb-6 relative">
                    <img 
                      src={product.images[0] || 'https://via.placeholder.com/1200x1500?text=VeyronChain'} 
                      alt={product.name} 
                      className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-[0.16,1,0.3,1]" 
                    />
                  </div>
                  <div className="text-center transform-gpu">
                    <h3 className="font-headline-md text-2xl md:text-3xl uppercase text-espresso mb-2">{product.name}</h3>
                    <div className="font-label-caps text-xs tracking-widest text-sage mb-2">{product.gender} • {product.category}</div>
                    <div className="font-body-md text-espresso/80">${product.price.toLocaleString()}</div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
