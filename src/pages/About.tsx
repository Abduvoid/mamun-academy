import { motion } from 'motion/react';
import { CheckCircle2, Award, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export default function AboutPage({ t, aboutPoints, lang }: { t: any, aboutPoints: any[], lang: string }) {
  return (
    <div className="pt-24 md:pt-32 pb-16 md:pb-20 min-h-screen">
      <div className="container mx-auto px-6 relative z-10">
        {/* Hero Section - The one from the screenshot */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center mb-20 md:mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -50 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: false }}
            transition={{ duration: 1.5 }}
          >
            <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-600 rounded-full text-xs sm:text-sm font-bold uppercase tracking-widest mb-6">
              {t.aboutTitle}
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-heading font-bold text-slate-900 mb-6 md:mb-8 leading-tight">
              {t.aboutHeading}
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-slate-600 mb-8 md:mb-12 leading-relaxed">
              {t.aboutText}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-12">
              {aboutPoints.map((point, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: i * 0.2, duration: 1.2 }}
                  className="flex items-center gap-3 sm:gap-4 p-4 sm:p-5 bg-white rounded-2xl shadow-lg border border-blue-50"
                >
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-white shadow-lg shrink-0" style={{ backgroundColor: point.color }}>
                    <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <span className="text-base sm:text-lg font-bold text-slate-800">{point.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 1.8, type: "spring" }}
            className="relative"
          >
            <div className="relative rounded-[3rem] md:rounded-[4rem] overflow-hidden shadow-2xl border-8 border-white aspect-square">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200" 
                alt="About Ma'mun Academy"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-500/10 rounded-full" />
          </motion.div>
        </div>

        {/* Vision Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 1.5 }}
          className="bg-blue-600 rounded-[3rem] p-12 md:p-20 text-white mb-32 relative overflow-hidden"
        >
          <div className="relative z-10 max-w-3xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">Bizning maqsadimiz</h2>
            <p className="text-xl text-blue-100 leading-relaxed mb-8">
              {lang === 'uz' 
                ? "Bizning asosiy maqsadimiz - O'zbekiston yoshlariga jahon standartlariga mos ta'lim berish va ularni xalqaro mehnat bozorida raqobatbardosh mutaxassislar qilib tayyorlashdir." 
                : lang === 'ru' 
                ? "Наша главная цель - предоставить молодежи Узбекистана образование, соответствующее мировым стандартам, и подготовить их как конкурентоспособных специалистов на международном рынке труда."
                : "Our main goal is to provide the youth of Uzbekistan with education that meets world standards and prepare them as competitive specialists in the international labor market."}
            </p>
          </div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        </motion.div>

        {/* Values Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Bizning qadriyatlarimiz</h2>
          <div className="w-24 h-1.5 bg-blue-600 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {[
            { 
              title: "Sifat", 
              desc: "Biz har doim ta'lim sifatini birinchi o'ringa qo'yamiz. Har bir dars puxta rejalashtirilgan.",
              icon: <Award className="w-8 h-8" />,
              color: "bg-orange-100 text-orange-600"
            },
            { 
              title: "Ishonch", 
              desc: "Talabalarimiz bizga ishonishadi va biz bu ishonchni oqlash uchun tinimsiz mehnat qilamiz.",
              icon: <Star className="w-8 h-8" />,
              color: "bg-blue-100 text-blue-600"
            },
            { 
              title: "Natija", 
              desc: "Bizning asosiy ko'rsatkichimiz - bu talabalarimizning erishgan yutuqlari va ishga joylashishi.",
              icon: <CheckCircle2 className="w-8 h-8" />,
              color: "bg-green-100 text-green-600"
            }
          ].map((value, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: idx * 0.2, duration: 1.2 }}
              className="bg-white p-10 rounded-[3rem] shadow-xl border border-blue-50 hover:shadow-2xl transition-all group"
            >
              <div className={`w-16 h-16 rounded-2xl ${value.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                {value.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{value.title}</h3>
              <p className="text-slate-600 leading-relaxed">{value.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 1.5 }}
          className="text-center bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden"
        >
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">Biz bilan bog'lanishni xohlaysizmi?</h2>
            <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
              Savollaringiz bo'lsa yoki kurslarimizga yozilishni istasangiz, biz bilan bog'laning.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-12 py-8 text-xl font-bold transition-all hover:scale-105">
                {t.contact}
              </Button>
            </Link>
          </div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-600/5 to-transparent pointer-events-none" />
        </motion.div>
      </div>
    </div>
  );
}
