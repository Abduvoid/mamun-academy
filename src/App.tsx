/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  BookOpen, 
  Code, 
  Globe, 
  Languages, 
  PhoneCall, 
  Send, 
  MapPin, 
  Menu, 
  X, 
  GraduationCap,
  Instagram,
  Facebook,
  MessageCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';

// Pages
import Home from './pages/Home';
import AboutPage from './pages/About';
import CoursePage from './pages/CourseDetail';
import CoursesPage from './pages/CoursesPage';
import ContactPage from './pages/Contact';

// --- Components ---

const Logo = ({ className = "", light = false, footer = false }: { className?: string; light?: boolean; footer?: boolean }) => (
  <div className={`flex items-center gap-4 ${className}`}>
    <div className={`${footer ? 'bg-blue-600 p-4' : 'bg-blue-600 p-3'} rounded-2xl shadow-lg shadow-blue-200/50`}>
      <GraduationCap className={`text-white ${footer ? 'w-10 h-10' : 'w-8 h-8'}`} />
    </div>
    <div className="flex flex-col leading-tight">
      <span className={`${footer ? 'text-4xl' : 'text-2xl'} font-heading font-bold ${light || footer ? 'text-white' : 'text-slate-900'}`}>Ma'mun</span>
      <span className={`${footer ? 'text-sm' : 'text-xs'} uppercase tracking-[0.25em] font-bold ${light || footer ? 'text-blue-300' : 'text-blue-600'}`}>Academy</span>
    </div>
  </div>
);

const BackgroundPattern = () => {
  const [logos, setLogos] = useState<{ top: string; left: string; rotate: number; scale: number; duration: number; delay: number }[]>([]);

  useEffect(() => {
    const generatedLogos = Array.from({ length: 15 }).map(() => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      rotate: Math.random() * 360,
      scale: 0.5 + Math.random() * 1,
      duration: 20 + Math.random() * 30,
      delay: Math.random() * -20,
    }));
    setLogos(generatedLogos);
  }, []);

  return (
    <div className="fixed inset-0 z-0 opacity-[0.05] pointer-events-none overflow-hidden select-none">
      {logos.map((logo, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ 
            opacity: 1,
            rotate: [logo.rotate, logo.rotate + 360]
          }}
          transition={{ 
            opacity: { duration: 2 },
            rotate: { duration: logo.duration * 2, repeat: Infinity, ease: "linear" }
          }}
          className="absolute"
          style={{ top: logo.top, left: logo.left, scale: logo.scale, willChange: 'transform' }}
        >
          <GraduationCap className="w-16 h-16 text-blue-800" />
        </motion.div>
      ))}
    </div>
  );
};

// --- Translations ---

const translations = {
  uz: {
    about: "Biz haqimizda",
    courses: "Kurslar",
    contact: "Bog'lanish",
    heroTitle: "Ma'mun Academy",
    heroSubtitle: "Kelajagingizni biz bilan boshlang. Zamonaviy bilimlar markazi.",
    heroBtn: "Kurslarni ko'rish",
    aboutTitle: "Biz haqimizda",
    aboutHeading: "Sizning muvaffaqiyatingiz - bizning maqsadimiz",
    aboutText: "Ma'mun Academy - bu kelajak mutaxassislarini tayyorlaydigan zamonaviy ta'lim maskani. Biz har bir talabaga individual yondashamiz.",
    advantagesTitle: "Afzalliklarimiz",
    advantagesHeading: "Nima uchun biz?",
    contactTitle: "Aloqa uchun",
    contactHeading: "Savollar uchun",
    galleryHeading: "Akademiya hayotidan lavhalar",
    footerRights: "Barcha huquqlar himoyalangan.",
    aboutBtn: "Batafsil ma'lumot",
    contactName: "Ismingiz",
    contactPhone: "Telefon raqamingiz",
    contactMessage: "Xabar",
    contactSend: "Xabarni yuborish",
    contactPlaceholderName: "Ismingizni kiriting",
    contactPlaceholderPhone: "+998",
    contactPlaceholderMessage: "Xabaringizni yozing...",
    contactInfoTitle: "Biz bilan bog'laning",
    points: ["Xalqaro standartlar", "Amaliy darslar", "Ishga ko'mak", "Doimiy yordam"],
    courseList: [
      { title: "IT kurslari", desc: "Frontend, Backend va Full-stack dasturlash." },
      { title: "Ingliz tili", desc: "General English va IELTS kurslari." },
      { title: "Koreys tili", desc: "EPS-TOPIK va muloqot uchun." },
      { title: "Boshqa kurslar", desc: "Matematika, Rus tili va boshqalar." }
    ],
    foundersTitle: "O'quv markazimiz asoschisi",
    foundersHeading: "O'quv maktabimiz asoschisi ta'lim sohasidagi tajribali mutaxassisdir.",
    teachersTitle: "Bizning jamoa",
    teachersHeading: "Darslarni esa kamida 5 yillik tajribaga ega yirik kompaniyalarning hozirgi mutaxassislari olib boradilar.",
    experience: "tajriba"
  },
  ru: {
    about: "О нас",
    courses: "Курсы",
    contact: "Контакты",
    heroTitle: "Ma'mun Academy",
    heroSubtitle: "Начните свое будущее с нами. Центр современных знаний.",
    heroBtn: "Посмотреть курсы",
    aboutTitle: "О нас",
    aboutHeading: "Ваш успех - наша цель",
    aboutText: "Ma'mun Academy - это современное образовательное учреждение, готовящее специалистов будущего. Мы подходим к каждому студенту индивидуально.",
    advantagesTitle: "Наши преимущества",
    advantagesHeading: "Почему мы?",
    contactTitle: "Для связи",
    contactHeading: "Для вопросов",
    galleryHeading: "Сцены из жизни академии",
    footerRights: "Все права защищены.",
    aboutBtn: "Подробнее",
    contactName: "Ваше имя",
    contactPhone: "Номер телефона",
    contactMessage: "Сообщение",
    contactSend: "Отправить сообщение",
    contactPlaceholderName: "Введите ваше имя",
    contactPlaceholderPhone: "+998",
    contactPlaceholderMessage: "Напишите ваше сообщение...",
    contactInfoTitle: "Свяжитесь с нами",
    points: ["Международные стандарты", "Практические занятия", "Помощь в работе", "Постоянная поддержка"],
    courseList: [
      { title: "IT курсы", desc: "Frontend, Backend и Full-stack программирование." },
      { title: "Английский язык", desc: "Курсы General English и IELTS." },
      { title: "Корейский язык", desc: "EPS-TOPIK и для общения." },
      { title: "Другие курсы", desc: "Математика, Русский язык и другие." }
    ],
    foundersTitle: "Основатель нашего центра",
    foundersHeading: "Основатель нашей школы - опытный специалист в сфере образования.",
    teachersTitle: "Наша команда",
    teachersHeading: "Занятия проводят действующие специалисты крупных компаний с опытом работы не менее 5 лет.",
    experience: "опыт"
  },
  en: {
    about: "About Us",
    courses: "Courses",
    contact: "Contact",
    heroTitle: "Ma'mun Academy",
    heroSubtitle: "Start your future with us. Modern knowledge center.",
    heroBtn: "View Courses",
    aboutTitle: "About Us",
    aboutHeading: "Your success is our goal",
    aboutText: "Ma'mun Academy is a modern educational institution preparing specialists of the future. We approach each student individually.",
    advantagesTitle: "Our Advantages",
    advantagesHeading: "Why choose us?",
    contactTitle: "Contact Us",
    contactHeading: "For Questions",
    galleryHeading: "Scenes from Academy Life",
    footerRights: "All rights reserved.",
    aboutBtn: "Learn More",
    contactName: "Your Name",
    contactPhone: "Phone Number",
    contactMessage: "Message",
    contactSend: "Send Message",
    contactPlaceholderName: "Enter your name",
    contactPlaceholderPhone: "+998",
    contactPlaceholderMessage: "Write your message...",
    contactInfoTitle: "Contact Us",
    points: ["International standards", "Practical lessons", "Job assistance", "Constant support"],
    courseList: [
      { title: "IT Courses", desc: "Frontend, Backend, and Full-stack programming." },
      { title: "English Language", desc: "General English and IELTS courses." },
      { title: "Korean Language", desc: "EPS-TOPIK and for communication." },
      { title: "Other Courses", desc: "Mathematics, Russian, and others." }
    ],
    foundersTitle: "Founder of Our Center",
    foundersHeading: "Our school founder is an experienced professional in the field of education.",
    teachersTitle: "Our Team",
    teachersHeading: "Classes are taught by current experts from major companies with at least 5 years of experience.",
    experience: "experience"
  }
};

// --- Main App ---

export default function App() {
  const [lang, setLang] = useState<'uz' | 'ru' | 'en'>('uz');
  const t = translations[lang];
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navItems = [
    { name: t.about, href: "/about" },
    { name: t.courses, href: "/courses" },
    { name: t.contact, href: "/contact" },
  ];

  const courseData = [
    { 
      id: "it-kurslari",
      title: t.courseList[0].title, 
      desc: t.courseList[0].desc, 
      icon: <Code />, 
      color: "bg-blue-500", 
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600",
      fullDesc: lang === 'uz' ? "Frontend, Backend va Full-stack dasturlash bo'yicha chuqurlashtirilgan kurslar. Bizda siz zamonaviy texnologiyalarni (React, Node.js, Python) o'rganasiz va real loyihalar ustida ishlaysiz." : lang === 'ru' ? "Углубленные курсы по Frontend, Backend и Full-stack программированию. У нас вы изучите современные технологии (React, Node.js, Python) и будете работать над реальными проектами." : "Advanced courses in Frontend, Backend, and Full-stack programming. Here you will learn modern technologies (React, Node.js, Python) and work on real projects."
    },
    { 
      id: "ingliz-tili",
      title: t.courseList[1].title, 
      desc: t.courseList[1].desc, 
      icon: <Globe />, 
      color: "bg-green-500", 
      image: "https://images.unsplash.com/photo-1543165796-5426273eaab3?auto=format&fit=crop&q=80&w=600",
      fullDesc: lang === 'uz' ? "General English va IELTS tayyorlov kurslari. Bizning metodikamiz so'zlashuv va eshitish qobiliyatlarini rivojlantirishga qaratilgan." : lang === 'ru' ? "Курсы General English и подготовки к IELTS. Наша методика направлена на развитие навыков говорения и аудирования." : "General English and IELTS preparation courses. Our methodology is focused on developing speaking and listening skills."
    },
    { 
      id: "koreys-tili",
      title: t.courseList[2].title, 
      desc: t.courseList[2].desc, 
      icon: <Languages />, 
      color: "bg-red-500", 
      image: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&q=80&w=600",
      fullDesc: lang === 'uz' ? "EPS-TOPIK imtihoniga tayyorgarlik va kundalik muloqot uchun koreys tili kurslari. Koreyada ishlash va o'qish istagida bo'lganlar uchun maxsus dastur." : lang === 'ru' ? "Курсы корейского языка для подготовки к экзамену EPS-TOPIK и повседневного общения. Специальная программа для тех, кто хочет работать и учиться в Корее." : "Korean language courses for EPS-TOPIK exam preparation and daily communication. Special program for those who want to work and study in Korea."
    },
    { 
      id: "boshqa-kurslar",
      title: t.courseList[3].title, 
      desc: t.courseList[3].desc, 
      icon: <BookOpen />, 
      color: "bg-purple-500", 
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=600",
      fullDesc: lang === 'uz' ? "Matematika, Rus tili va maktab fanlari bo'yicha tayyorlov kurslari. Biz bilan imtihonlarga yuqori darayevda tayyorlaning." : lang === 'ru' ? "Подготовительные курсы по математике, русскому языку и школьным предметам. Готовьтесь к экзаменам на высоком уровне вместе с нами." : "Preparation courses for Mathematics, Russian, and school subjects. Prepare for exams at a high level with us."
    },
  ];

  const aboutPoints = [
    { text: t.points[0], color: "#3B82F6" },
    { text: t.points[1], color: "#10B981" },
    { text: t.points[2], color: "#F59E0B" },
    { text: t.points[3], color: "#8B5CF6" },
  ];

  const teachersData = [
    { name: "Bunyodbek Bekmuxammedov", role: "Front-End developer", experience: "5+", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
    { name: "Amirxon Ibaydillayev", role: "Front-End developer", experience: "6+", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400" },
    { name: "Sharifjon Mo'minov", role: "Back-End developer", experience: "5+", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" },
    { name: "Azamat Azamatov", role: "Back-End developer", experience: "7+", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400" },
  ];

  const founderData = {
    name: "Ma'mura Xonim",
    role: "Founder & CEO",
    bio: lang === 'uz' ? "Ta'lim sohasida 10 yildan ortiq tajribaga ega mutaxassis. Ma'mun Academy'ni zamonaviy yoshlar uchun bilim maskani sifatida tashkil etgan." : lang === 'ru' ? "Специалист с более чем 10-летним опытом работы в сфере образования. Основала Ma'mun Academy как центр знаний для современной молодежи." : "A specialist with more than 10 years of experience in the field of education. Founded Ma'mun Academy as a knowledge center for modern youth.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400"
  };

  const handleNavClick = (href: string) => {
    if (href.startsWith('/#')) {
      const id = href.split('#')[1];
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 100);
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate(href);
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F0F7FF] font-sans selection:bg-blue-200 selection:text-blue-900 overflow-x-hidden relative">
      <BackgroundPattern />
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-blue-900 shadow-xl py-4">
        <div className="container mx-auto px-6 flex items-center gap-8">
          <Link to="/" className="flex-shrink-0">
            <Logo light={true} />
          </Link>

          <div className="hidden md:flex flex-1 justify-center items-center gap-10">
            {navItems.map((item) => (
              <button 
                key={item.name} 
                onClick={() => handleNavClick(item.href)}
                className="text-base font-bold transition-all hover:scale-110 text-white hover:text-blue-300"
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-6 ml-auto">
            <div className={`flex p-1 rounded-full border transition-colors ${(scrolled || location.pathname !== '/') ? 'bg-slate-100 border-slate-200' : 'bg-white/10 border-white/20'}`}>
              {(['uz', 'ru', 'en'] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`px-3 py-1 rounded-full text-xs font-bold uppercase transition-all ${lang === l ? ((scrolled || location.pathname !== '/') ? 'bg-white text-blue-600 shadow-sm' : 'bg-white text-blue-600') : ((scrolled || location.pathname !== '/') ? 'text-slate-400 hover:text-slate-600' : 'text-white/60 hover:text-white')}`}
                >
                  {l}
                </button>
              ))}
            </div>
            <Button 
              onClick={() => handleNavClick('/contact')}
              className={`rounded-full px-8 py-6 font-bold transition-all hover:scale-105 ${(scrolled || location.pathname !== '/') ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200' : 'bg-white/20 backdrop-blur-md text-white border border-white/30 hover:bg-white/30'}`}
            >
              {t.contact}
            </Button>
          </div>

          <button className={`md:hidden ml-auto ${(scrolled || location.pathname !== '/') ? 'text-slate-900' : 'text-white'}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
            >
              <div className="p-6 flex flex-col gap-4">
                {navItems.map((item) => (
                  <button key={item.name} onClick={() => handleNavClick(item.href)} className="text-left text-lg font-bold text-slate-700">
                    {item.name}
                  </button>
                ))}
                <div className="flex gap-4 py-4 border-t border-slate-100">
                  {(['uz', 'ru', 'en'] as const).map((l) => (
                    <button
                      key={l}
                      onClick={() => { setLang(l); setIsMenuOpen(false); }}
                      className={`px-4 py-2 rounded-xl text-sm font-bold uppercase ${lang === l ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'}`}
                    >
                      {l}
                    </button>
                  ))}
                </div>
                <Button 
                  onClick={() => handleNavClick('/contact')}
                  className="w-full bg-blue-600 text-white rounded-xl py-6 text-lg font-bold"
                >
                  {t.contact}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <Routes>
        <Route path="/" element={<Home t={t} lang={lang} courseData={courseData} aboutPoints={aboutPoints} teachersData={teachersData} founderData={founderData} />} />
        <Route path="/about" element={<AboutPage t={t} aboutPoints={aboutPoints} lang={lang} />} />
        <Route path="/courses" element={<CoursesPage courseData={courseData} lang={lang} />} />
        <Route path="/contact" element={<ContactPage t={t} lang={lang} />} />
        <Route path="/courses/:id" element={<CoursePage courseData={courseData} lang={lang} />} />
      </Routes>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="bg-slate-950 text-white pt-20 pb-10"
      >
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <Logo footer />
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6">{t.courses}</h4>
              <ul className="space-y-4 text-slate-400">
                {courseData.map((c, i) => (
                  <li key={i} className="hover:text-blue-400 transition-colors cursor-pointer">
                    <Link to={`/courses/${c.id}`}>{c.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6">{t.contact}</h4>
              <ul className="space-y-4 text-slate-400">
                <li className="hover:text-blue-400 transition-colors">
                  <Link to="/about">{t.about}</Link>
                </li>
                <li className="hover:text-blue-400 transition-colors">
                  <Link to="/courses">{t.courses}</Link>
                </li>
                <li className="hover:text-blue-400 transition-colors">
                  <Link to="/contact">{t.contact}</Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6">{lang === 'uz' ? 'Bog\'lanish' : lang === 'ru' ? 'Контакты' : 'Contact'}</h4>
              <ul className="space-y-4 text-slate-400">
                <li className="flex items-center gap-3 whitespace-nowrap">
                  <PhoneCall className="w-5 h-5 text-blue-500 flex-shrink-0" />
                  +998 90 123 45 67
                </li>
                <li className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-blue-500" />
                  @mamun_academy
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6">Ijtimoiy tarmoqlar</h4>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center hover:bg-blue-600 transition-all shadow-lg">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="#" className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center hover:bg-blue-600 transition-all shadow-lg">
                  <Facebook className="w-6 h-6" />
                </a>
                <a href="#" className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center hover:bg-blue-600 transition-all shadow-lg">
                  <Send className="w-6 h-6 text-white" />
                </a>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-center">
            <p className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} Ma'mun Academy. {t.footerRights}
            </p>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
