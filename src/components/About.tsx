import { motion } from 'motion/react';
import { CheckCircle } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://picsum.photos/seed/spices/800/600" 
                alt="Indian Spices and Culture" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-emerald-900/20 mix-blend-multiply"></div>
            </div>
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden md:block">
              <p className="text-4xl font-bold text-emerald-600">100%</p>
              <p className="text-slate-600 font-medium">Organic Certified</p>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <span className="text-emerald-600 font-semibold tracking-wider uppercase text-sm">About Us</span>
            <h2 className="text-4xl font-bold text-slate-900 mt-2 mb-6">Bringing the Essence of India to the World</h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-6">
              At <span className="font-semibold text-slate-900">Vrushabh Global Ventures</span>, we are passionate about connecting global markets with the rich agricultural heritage and artistic craftsmanship of India.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Specializing in premium organic jaggery, high-curcumin turmeric, and exquisite handcrafted carpets, we ensure that every product we export meets the highest international standards of quality and purity.
            </p>

            <div className="space-y-4">
              {[
                'Direct sourcing from farmers and artisans',
                'Strict quality control and lab testing',
                'Sustainable and eco-friendly packaging',
                'Seamless global logistics and documentation'
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <a href="#contact" className="px-8 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-semibold transition-all inline-flex items-center gap-2">
                Learn More About Our Process
              </a>
            </div>
          </motion.div>
        </div>



      </div>
    </section>
  );
}
