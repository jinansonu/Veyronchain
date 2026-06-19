import React from 'react';
import { motion } from 'motion/react';
import { useParams, Link } from 'react-router-dom';
import { useProduct, useProducts } from '../hooks/useFirebaseProducts';
import { ArrowRight } from 'lucide-react';

export default function ProductPage() {
  const { id } = useParams();
  const { product, loading } = useProduct(id);
  const { products: relatedProducts } = useProducts(product?.category);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-cream">
        <div className="w-16 h-16 border-t-2 border-espresso rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-32 pb-24 px-10 md:px-20 bg-cream min-h-screen text-center">
        <h1 className="font-headline-lg text-4xl text-espresso mb-8">Product Not Found</h1>
        <Link to="/collections" className="font-label-caps text-xs tracking-[0.2em] border-b border-espresso pb-2 hover:text-sage transition-colors">
          RETURN TO COLLECTIONS
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6 md:px-10 lg:px-20 max-w-[2000px] mx-auto bg-cream min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-32">
        {/* Gallery */}
        <div className="space-y-8">
          {product.images?.map((img, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white aspect-[4/5] overflow-hidden"
            >
               <img 
                  src={img} 
                  alt={`${product.name} - View ${idx + 1}`} 
                  className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-700" 
                />
            </motion.div>
          ))}
        </div>

        {/* Details stickied */}
        <div className="lg:sticky top-32 h-max py-8">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="font-label-caps text-xs tracking-widest text-sage mb-4">{product.gender} • {product.category}</div>
            <h1 className="font-headline-lg text-4xl md:text-5xl lg:text-6xl uppercase text-espresso mb-6">{product.name}</h1>
            <div className="font-body-lg text-xl text-espresso/80 mb-12">${product.price.toLocaleString()}</div>
            
            <p className="font-body-md text-espresso/70 leading-relaxed max-w-md mb-12">
              {product.description}
            </p>

            <button className="group relative overflow-hidden inline-flex items-center justify-center bg-espresso text-ivory font-label-caps text-xs tracking-[0.3em] w-full max-w-md h-16 shadow-sm mb-16">
              <div className="absolute inset-0 bg-sage -translate-x-[110%] skew-x-[-20deg] group-hover:translate-x-0 group-hover:skew-x-0 transition-all duration-700 ease-[0.16,1,0.3,1] origin-left"></div>
              <span className="relative z-10 flex items-center justify-between w-full px-8">
                <span>ADD TO CART</span>
                <span>${product.price.toLocaleString()}</span>
              </span>
            </button>

            <div className="space-y-6 max-w-md border-t border-divider pt-8">
              <div className="grid grid-cols-2 gap-4 border-b border-divider pb-4">
                <span className="font-label-caps text-[10px] tracking-widest text-espresso/50">MATERIALS</span>
                <span className="font-body-md text-sm text-espresso/80 text-right">Architectural Silver & Soft Sage</span>
              </div>
              <div className="grid grid-cols-2 gap-4 border-b border-divider pb-4">
                <span className="font-label-caps text-[10px] tracking-widest text-espresso/50">AVAILABILITY</span>
                <span className="font-body-md text-sm text-espresso/80 text-right">In Stock - Ships globally</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 1 && (
        <div className="border-t border-divider pt-24">
          <div className="flex justify-between items-end mb-16">
            <h2 className="font-headline-lg text-3xl md:text-4xl uppercase text-espresso">More from {product.category}</h2>
            <Link to={`/collections/${product.category.toLowerCase().replace(' ', '-')}`} className="hidden md:flex items-center gap-2 font-label-caps text-xs tracking-[0.2em] hover:text-sage transition-colors">
              VIEW ALL <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="flex overflow-x-auto gap-8 pb-8 no-scrollbar snap-x">
            {relatedProducts.filter(p => p.id !== product.id).map(prod => (
              <Link key={prod.id} to={`/products/${prod.id}`} className="min-w-[280px] md:min-w-[320px] lg:min-w-[400px] shrink-0 group snap-start">
                <div className="bg-white aspect-[4/5] overflow-hidden mb-6">
                  <img src={prod.images[0]} alt={prod.name} className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-[0.16,1,0.3,1]" />
                </div>
                <h3 className="font-headline-md text-2xl uppercase text-espresso mb-2">{prod.name}</h3>
                <div className="font-body-md text-espresso/80">${prod.price.toLocaleString()}</div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
