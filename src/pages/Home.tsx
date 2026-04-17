import { motion } from 'motion/react';
import { ChevronRight, Code, Globe, Languages, BookOpen, Users, Award, Clock, CheckCircle2, Star, GraduationCap, MessageCircle, MapPin, Send, ArrowRight, PhoneCall } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';

export default function Home({ t, lang, courseData, aboutPoints, teachersData, founderData }: { t: any, lang: string, courseData: any[], aboutPoints: any[], teachersData: any[], founderData: any }) {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1920" 
            alt="Academy Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-blue-900/40" />
        </div>

        <div className="container mx-auto px-6 z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.4 } }
            }}
            className="max-w-4xl mx-auto"
          >
            <motion.h1 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 1.2 }}
              className="text-3xl sm:text-4xl md:text-6xl font-heading font-bold text-white leading-tight mb-6 md:mb-8 drop-shadow-2xl"
            >
              {t.heroTitle.split(' ')[0]} <span className="text-blue-400">{t.heroTitle.split(' ')[1]}</span>
            </motion.h1>
            <motion.p 
              variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: 1.2 }}
              className="text-base sm:text-lg md:text-xl text-blue-50 mb-8 md:mb-12 max-w-2xl mx-auto px-4 drop-shadow-lg"
            >
              {t.heroSubtitle}
            </motion.p>
            <motion.div variants={{ hidden: { opacity: 0, scale: 0.8 }, visible: { opacity: 1, scale: 1 } }}>
              <Link to="/courses">
                <Button 
                  size="lg" 
                  className="relative bg-blue-500 hover:bg-blue-600 text-white rounded-full px-8 sm:px-12 py-6 sm:py-8 text-lg sm:text-2xl shadow-2xl shadow-blue-900/50 group border-none overflow-hidden"
                >
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-white"
                  />
                  <span className="relative z-10 flex items-center gap-2">
                    {t.heroBtn}
                    <ChevronRight className="group-hover:translate-x-2 transition-transform" />
                  </span>
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Summary */}
      <section id="about" className="py-16 md:py-32 bg-transparent overflow-hidden relative">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
            <motion.div 
              whileInView={{ opacity: 1, x: 0 }} 
              initial={{ opacity: 0, x: -50 }} 
              viewport={{ once: false }}
              transition={{ duration: 1.5 }}
            >
              <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-600 rounded-full text-xs sm:text-sm font-bold uppercase tracking-widest mb-6">
                {t.aboutTitle}
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-5xl font-heading font-bold text-slate-900 mb-6 md:mb-8 leading-tight">
                {t.aboutHeading}
              </h3>
              <p className="text-base sm:text-lg md:text-xl text-slate-600 mb-8 md:mb-12 leading-relaxed">
                {t.aboutText}
              </p>
              
              <Link to="/about">
                <Button size="lg" className="rounded-full px-8 md:px-10 py-6 md:py-8 bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-xl shadow-blue-200 transition-all hover:scale-105">
                  {t.aboutBtn}
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 1.8, type: "spring" }}
              className="relative"
            >
              <div className="relative rounded-[3rem] md:rounded-[4rem] overflow-hidden shadow-2xl border-8 border-white aspect-video">
                <img 
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200" 
                  alt="About Ma'mun Academy"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Founders Section - Based on Image 1 */}
      <section className="py-16 md:py-32 bg-transparent overflow-hidden relative">
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false }}
            transition={{ duration: 1.2 }}
            className="mb-12 md:mb-16"
          >
            <div className="inline-block px-4 py-2 bg-blue-600 text-white rounded-xl text-xs sm:text-sm font-bold uppercase tracking-widest mb-6">
              {t.foundersTitle}
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-5xl font-heading font-bold text-slate-900 leading-tight max-w-4xl mx-auto">
              {t.foundersHeading.split(' ').map((word: string, i: number) => (
                <span key={i} className={word.includes('tajribali') || word.includes('mutaxassis') || word.includes('o\'quv') ? 'text-blue-600' : ''}>
                  {word}{' '}
                </span>
              ))}
            </h3>
          </motion.div>

          <div className="flex justify-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 1.5 }}
              className="relative group max-w-sm w-full"
            >
              {/* Circular Background */}
              <div className="absolute inset-x-0 top-0 bottom-10 bg-blue-600 rounded-full scale-110 group-hover:scale-125 transition-transform duration-1000" />
              
              <div className="relative pt-10">
                <img 
                  src={founderData.image} 
                  alt={founderData.name} 
                  className="w-full h-auto object-cover rounded-full mb-[-10%] relative z-10 grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Frosted Details Card */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[110%] bg-white/10 backdrop-blur-2xl border border-white/20 p-8 rounded-[2.5rem] shadow-2xl z-20 text-white text-left">
                  <h4 className="text-2xl font-black mb-1">{founderData.name}</h4>
                  <p className="text-blue-200 font-bold mb-4 uppercase text-xs tracking-widest">{founderData.role}</p>
                  <p className="text-sm opacity-90 leading-relaxed font-medium">
                    {founderData.bio}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-16 md:py-32 bg-transparent">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12 md:mb-20">
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-xs sm:text-sm mb-4">{t.courses}</h2>
            <h3 className="text-2xl sm:text-3xl md:text-5xl font-heading font-bold text-slate-900">{t.heroBtn}</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {courseData.map((course, i) => (
              <motion.div
                key={i}
                whileInView={{ y: 0, opacity: 1 }}
                initial={{ y: 50, opacity: 0 }}
                viewport={{ once: false, amount: 0.1 }}
                transition={{ duration: 1.2, delay: i * 0.2 }}
                className="group relative"
              >
                <Card className="h-full border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2rem] overflow-hidden bg-white flex flex-col">
                  <div className="relative h-64 overflow-hidden">
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`p-2 rounded-xl ${course.color} text-white shadow-lg`}>{course.icon}</div>
                        <h4 className="text-xl font-heading font-bold text-white">{course.title}</h4>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-6 flex flex-col justify-between flex-grow">
                    <p className="text-slate-600 text-sm mb-6 line-clamp-3">{course.desc}</p>
                    <Link to={`/courses/${course.id}`}>
                      <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black py-8 text-lg shadow-lg shadow-blue-100 group-hover:shadow-blue-200 transition-all flex items-center justify-center gap-3">
                        {lang === 'uz' ? 'Batafsil' : lang === 'ru' ? 'Подробнее' : 'Details'}
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Teachers Section - Based on Image 2 */}
      <section className="py-16 md:py-32 bg-slate-50/50 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12 md:mb-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 1.2 }}
            >
              <div className="inline-block px-6 md:py-2 bg-blue-600 text-white rounded-xl text-sm sm:text-lg font-bold lowercase mb-6 md:mb-8">
                {t.teachersTitle}
              </div>
              <h3 className="text-xl sm:text-2xl md:text-5xl font-heading font-black text-slate-900 leading-tight max-w-5xl mx-auto">
                {lang === 'uz' ? (
                  <>
                    Darslarni esa kamida <span className="text-orange-500">5 yillik tajribaga ega</span> yirik kompaniyalarning hozirgi mutaxassislari olib boradilar.
                  </>
                ) : lang === 'ru' ? (
                  <>
                    Занятия проводят действующие специалисты крупных компаний с <span className="text-orange-500">опытом работы не менее 5 лет</span>.
                  </>
                ) : (
                  <>
                    Classes are taught by current experts from major companies with at least <span className="text-orange-500">5 years of experience</span>.
                  </>
                )}
              </h3>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {teachersData.map((teacher, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 1.5, delay: i * 0.2 }}
                className="group"
              >
                <div className="relative mb-8 aspect-[4/5] rounded-[2rem] overflow-hidden shadow-xl group-hover:shadow-2xl transition-all duration-500">
                  <img 
                    src={teacher.image} 
                    alt={teacher.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <h4 className="text-2xl font-black text-slate-900 mb-2 leading-tight">{teacher.name}</h4>
                <div className="flex flex-col gap-1">
                  <span className="text-blue-600 font-bold uppercase text-xs tracking-widest">Yo'nalish:</span>
                  <span className="text-slate-600 font-medium">{teacher.role}</span>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-16 md:py-32 bg-transparent">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }} transition={{ duration: 1.2 }} className="text-center mb-12 md:mb-16">
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-xs sm:text-sm mb-4">{t.advantagesTitle}</h2>
            <h3 className="text-2xl sm:text-3xl md:text-5xl font-heading font-bold text-slate-900 mb-6">{t.advantagesHeading}</h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { 
                icon: <Users />, 
                title: lang === 'uz' ? "Professional o'qituvchilar" : "Профессиональные преподаватели", 
                color: "bg-orange-100", 
                textColor: "text-orange-600", 
                desc: lang === 'uz' ? "Har bir o'qituvchimiz o'z sohasida kamida 5 yillik tajribaga ega va xalqaro sertifikatlarga ega." : "Каждый наш преподаватель имеет опыт работы не менее 5 лет и международные сертификаты." 
              },
              { 
                icon: <Award />, 
                title: lang === 'uz' ? "Hamyonbop narxlar" : "Доступные цены", 
                color: "bg-blue-100", 
                textColor: "text-blue-600", 
                desc: lang === 'uz' ? "Sifatli ta'lim hamma uchun ochiq. Bizda turli xil chegirmalar va to'lov rejalari mavjud." : "Качественное образование доступно каждому. У нас есть различные скидки и планы оплаты." 
              },
              { 
                icon: <Clock />, 
                title: lang === 'uz' ? "Zamonaviy metodika" : "Современная методика", 
                color: "bg-green-100", 
                textColor: "text-green-600", 
                desc: lang === 'uz' ? "Eng so'nggi texnologiyalar va interaktiv metodlar yordamida darslar o'tiladi." : "Занятия проводятся с использованием новейших технологий и интерактивных методов." 
              },
              { 
                icon: <CheckCircle2 />, 
                title: lang === 'uz' ? "Shinam muhit" : "Уютная обстановка", 
                color: "bg-purple-100", 
                textColor: "text-purple-600", 
                desc: lang === 'uz' ? "O'quv markazimizda dars qilish va dam olish uchun barcha sharoitlar yaratilgan." : "В нашем учебном центре созданы все условия для учебы и отдыха." 
              }
            ].map((adv, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.8, y: 50 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ type: "spring", stiffness: 40, damping: 20, delay: i * 0.3, duration: 1.5 }}
                whileHover={{ y: -15, scale: 1.05, boxShadow: "0 25px 50px -12px rgba(59, 130, 246, 0.25)" }} 
                className="bg-white p-8 rounded-[3rem] shadow-2xl shadow-blue-100 border border-blue-50 h-full flex flex-col group transition-all duration-500"
              >
                <motion.div 
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 1.5 }}
                  className={`w-16 h-16 rounded-3xl ${adv.color} flex items-center justify-center mb-6 ${adv.textColor} shadow-inner`}
                >
                  {adv.icon}
                </motion.div>
                <h4 className="text-2xl font-heading font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">{adv.title}</h4>
                <p className="text-slate-600 leading-relaxed">{adv.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 md:py-32 bg-transparent overflow-hidden">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 1.2 }}
            className="text-center mb-12"
          >
            <h3 className="text-2xl sm:text-4xl md:text-6xl font-heading font-bold text-slate-900">{t.galleryHeading}</h3>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 h-auto md:h-[800px]">
            <motion.div 
              whileInView={{ opacity: 1, y: 0 }} 
              initial={{ opacity: 0, y: 50 }} 
              viewport={{ once: false }} 
              transition={{ duration: 1.5 }}
              className="md:col-span-7 relative rounded-[2rem] md:rounded-[4rem] overflow-hidden shadow-2xl border-4 md:border-8 border-white group aspect-video md:aspect-auto max-h-[300px] md:max-h-none"
            >
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6 md:p-12">
                <div className="text-white">
                  <span className="text-sm font-bold uppercase tracking-widest opacity-80">Ma'mun Academy</span>
                  <h4 className="text-xl md:text-3xl font-bold">O'quv jarayoni</h4>
                </div>
              </div>
            </motion.div>
            <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-8">
              <motion.div 
                whileInView={{ opacity: 1, y: 0 }} 
                initial={{ opacity: 0, y: 50 }} 
                viewport={{ once: false }} 
                transition={{ duration: 1.5, delay: 0.3 }}
                className="relative rounded-[2rem] md:rounded-[4rem] overflow-hidden shadow-2xl border-4 md:border-8 border-white group aspect-video md:aspect-auto max-h-[250px] md:max-h-none"
              >
                <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6 md:p-8">
                  <div className="text-white">
                    <h4 className="text-xl md:text-2xl font-bold">Jamoaviy ish</h4>
                  </div>
                </div>
              </motion.div>
              <motion.div 
                whileInView={{ opacity: 1, y: 0 }} 
                initial={{ opacity: 0, y: 50 }} 
                viewport={{ once: false }} 
                transition={{ duration: 1.5, delay: 0.6 }}
                className="relative rounded-[2rem] md:rounded-[4rem] overflow-hidden shadow-2xl border-4 md:border-8 border-white group aspect-video md:aspect-auto max-h-[250px] md:max-h-none"
              >
                <img src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6 md:p-8">
                  <div className="text-white">
                    <h4 className="text-xl md:text-2xl font-bold">Muvaffaqiyat</h4>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
