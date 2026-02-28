import { motion } from 'motion/react';
import { PRODUCTS } from '../constants';

export default function Products() {
  return (
    <section id="products" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="max-w-2xl">
            <span className="text-emerald-600 font-semibold tracking-wider uppercase text-sm">Our Offerings</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">Premium Export Quality Products</h2>
          </div>
          <a href="#contact" className="hidden md:inline-flex items-center text-emerald-600 font-semibold hover:text-emerald-700 transition-colors mt-4 md:mt-0">
            View Full Catalog &rarr;
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-slate-800 uppercase tracking-wide">
                  {product.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2">{product.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  {product.description}
                </p>
                <button className="w-full py-3 px-4 bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-emerald-700 font-medium rounded-xl transition-colors border border-slate-200 hover:border-emerald-200">
                  Inquire Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <a href="#contact" className="inline-flex items-center text-emerald-600 font-semibold hover:text-emerald-700 transition-colors">
            View Full Catalog &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
