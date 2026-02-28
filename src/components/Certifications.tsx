import { motion } from 'motion/react';

export default function Certifications() {
  const certifications = [
    {
      name: 'APEDA',
      fullName: 'Agricultural and Processed Food Products Export Development Authority',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/9/97/APEDA_Logo.png',
      url: 'https://apeda.gov.in',
    },
    {
      name: 'Spices Board India',
      fullName: 'Spices Board, Ministry of Commerce & Industry',
      logo: 'https://upload.wikimedia.org/wikipedia/en/8/81/Spices_Board_India_logo.svg',
      url: 'https://www.indianspices.com',
    },
    {
      name: 'EPCH',
      fullName: 'Export Promotion Council for Handicrafts',
      logo: 'https://www.epch.in/images/logo.png',
      url: 'https://www.epch.in',
    },
    {
      name: 'ODOP Maharashtra',
      fullName: 'One District One Product - Waigaon Turmeric',
      logo: 'https://odop.maharashtra.gov.in/wp-content/uploads/2022/08/ODOP-Logo.png',
      url: 'https://odop.maharashtra.gov.in',
    },
    {
      name: 'FSSAI',
      fullName: 'Food Safety and Standards Authority of India',
      logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/FSSAI_logo.svg/1200px-FSSAI_logo.svg.png',
      url: 'https://fssai.gov.in',
    },
    {
      name: 'Make In India',
      fullName: 'Make In India Initiative',
      logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/6a/Make_In_India.png/220px-Make_In_India.png',
      url: 'https://www.makeinindia.com',
    }
  ];

  return (
    <section className="py-16 bg-slate-50 border-y border-slate-200">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h3 className="text-2xl font-bold text-slate-900">Government Recognized & Certified</h3>
          <p className="text-slate-600 mt-2">We adhere to the highest standards set by Indian Government Export Authorities</p>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
          {certifications.map((cert, index) => (
            <motion.a
              key={index}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group flex flex-col items-center"
            >
              <div className="h-24 w-32 bg-white rounded-xl shadow-sm border border-slate-100 flex items-center justify-center p-4 transition-all duration-300 hover:shadow-md hover:border-emerald-100">
                {/* Using placeholder images for logos to ensure they load reliably if external links break, 
                    but attempting to use real URLs where possible or generic placeholders with alt text */}
                <img 
                  src={cert.logo} 
                  alt={cert.name} 
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    // Fallback if external logo doesn't load - use a colorful placeholder
                    (e.target as HTMLImageElement).src = `https://placehold.co/120x60/white/059669?text=${cert.name}`;
                  }}
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="mt-3 text-xs font-semibold text-slate-500 group-hover:text-emerald-600 transition-colors max-w-[150px] text-center">
                {cert.name}
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
