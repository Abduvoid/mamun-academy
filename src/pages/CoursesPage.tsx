import { motion } from 'motion/react';
import { ArrowRight, Clock, Users, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';

export default function CoursesPage({ courseData, lang }: { courseData: any[], lang: string }) {
  return (
    <div className="pt-24 md:pt-32 pb-16 md:pb-20 min-h-screen">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-center mb-12 md:mb-20"
        >
          <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-600 rounded-full text-xs sm:text-sm font-bold uppercase tracking-widest mb-6">
            Bizning kurslarimiz
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-heading font-bold text-slate-900 mb-6 md:mb-8 leading-tight">
            {lang === 'uz' ? 'Zamonaviy kasblarni biz bilan o\'rganing' : lang === 'ru' ? 'Изучайте современные профессии с нами' : 'Learn modern professions with us'}
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            {lang === 'uz' 
              ? "Ma'mun Academy sizga eng talabgir sohalarda sifatli ta'lim beradi. Kurslarimiz amaliyotga yo'naltirilgan." 
              : lang === 'ru' 
              ? "Ma'mun Academy предоставляет качественное образование в самых востребованных областях. Наши курсы ориентированы на практику."
              : "Ma'mun Academy provides quality education in the most in-demand fields. Our courses are practice-oriented."}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {courseData.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: i * 0.2, duration: 1.2 }}
              className="px-0 md:px-0"
            >
              <Card className="group h-full bg-white/80 backdrop-blur-md border-white/50 shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2rem] md:rounded-[2.5rem] overflow-hidden flex flex-col">
                <div className="relative h-48 sm:h-64 overflow-hidden">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className={`absolute top-4 left-4 sm:top-6 sm:left-6 p-3 sm:p-4 rounded-xl sm:rounded-2xl ${course.color} text-white shadow-lg`}>
                    {course.icon}
                  </div>
                </div>
                <CardContent className="p-6 sm:p-8 flex flex-col flex-grow">
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 sm:mb-4">{course.title}</h3>
                  <p className="text-sm sm:text-base text-slate-600 mb-6 md:mb-8 line-clamp-3 leading-relaxed">{course.desc}</p>
                  
                  <div className="mt-auto space-y-4">
                    <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm font-bold text-slate-500 bg-slate-50 p-2 sm:p-3 rounded-xl">
                      <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-600" />
                      <span>6-9 oy</span>
                      <div className="w-1 h-1 rounded-full bg-slate-300" />
                      <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-green-600" />
                      <span>12 kishi</span>
                    </div>
                    
                    <Link to={`/courses/${course.id}`}>
                      <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl sm:rounded-2xl font-black py-6 sm:py-8 text-base sm:text-lg shadow-lg shadow-blue-100 group-hover:shadow-blue-200 transition-all flex items-center justify-center gap-3">
                        {lang === 'uz' ? 'Batafsil' : lang === 'ru' ? 'Подробнее' : 'Details'}
                        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-2 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Why our courses? */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 1.5 }}
          className="mt-32 bg-white rounded-[3rem] p-12 md:p-20 shadow-2xl border border-blue-50"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
                Nima uchun bizning kurslarni tanlashadi?
              </h2>
              <div className="space-y-6">
                {[
                  { t: "Individual yondashuv", d: "Har bir talabaning o'zlashtirish darajasiga qarab darslar tashkil etiladi." },
                  { t: "Zamonaviy metodika", d: "Nazariya va amaliyot uyg'unligidagi eng so'nggi o'qitish usullari." },
                  { t: "Karyera markazi", d: "Talabalarni ishga joylashtirish va portfoliolarini shakllantirishda ko'mak." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 flex-shrink-0">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 mb-2">{item.t}</h4>
                      <p className="text-slate-600">{item.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" 
                className="rounded-[3rem] shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-8 rounded-3xl shadow-xl">
                <div className="text-4xl font-black mb-1">100%</div>
                <div className="text-sm font-bold opacity-80">Amaliy bilimlar</div>
              </div>
            </div>
          </div>
        </motion.div>
        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 1.5 }}
          className="mt-32 text-center bg-blue-600 rounded-[3rem] p-12 md:p-20 text-white relative overflow-hidden"
        >
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">O'zingizga mos kursni tanlashda qiynalyapsizmi?</h2>
            <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto leading-relaxed">
              Bizning mutaxassislarimiz sizga qobiliyatingiz va qiziqishlaringizdan kelib chiqib eng to'g'ri yo'nalishni tanlashda yordam berishadi.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 rounded-full px-12 py-8 text-xl font-bold transition-all hover:scale-105 shadow-2xl">
                Bepul maslahat olish
              </Button>
            </Link>
          </div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        </motion.div>
      </div>
    </div>
  );
}
