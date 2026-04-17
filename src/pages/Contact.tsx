import { motion } from 'motion/react';
import { PhoneCall, Send, Globe, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ContactPage({ t, lang }: { t: any, lang: string }) {
  return (
    <div className="pt-24 md:pt-32 pb-16 md:pb-20 min-h-screen bg-slate-50">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-center mb-12 md:mb-20"
        >
          <div className="inline-block px-4 py-1.5 bg-blue-100 text-blue-600 rounded-full text-xs sm:text-sm font-bold uppercase tracking-widest mb-6">
            {t.contact}
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-heading font-bold text-slate-900 mb-6 md:mb-8 leading-tight">
            {lang === 'uz' ? 'Biz bilan bog\'laning' : lang === 'ru' ? 'Свяжитесь с нами' : 'Contact Us'}
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            {lang === 'uz' 
              ? "Savollaringiz bormi? Bizga xabar qoldiring yoki ko'rsatilgan raqamlarga qo'ng'iroq qiling." 
              : lang === 'ru' 
              ? "У вас есть вопросы? Оставьте нам сообщение или позвоните по указанным номерам."
              : "Do you have any questions? Leave us a message or call the numbers shown."}
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, type: "spring" }}
          className="max-w-6xl mx-auto bg-white rounded-[2rem] md:rounded-[3rem] shadow-2xl overflow-hidden border border-blue-50"
        >
          <div className="flex flex-col lg:flex-row">
            {/* Info Side */}
            <div className="lg:w-1/2 bg-blue-600 p-8 sm:p-12 md:p-20 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-3xl md:text-5xl font-bold mb-8 md:mb-10">{t.contactInfoTitle}</h3>
                <div className="space-y-6 md:space-y-8">
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 1 }}
                    className="flex items-center gap-4 md:gap-6"
                  >
                    <div className="w-12 h-12 md:w-14 md:h-14 bg-white/20 rounded-xl md:rounded-2xl flex items-center justify-center shrink-0">
                      <PhoneCall className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <div>
                      <p className="text-blue-100 text-[10px] md:text-sm font-bold uppercase tracking-widest">{lang === 'uz' ? 'Telefon' : lang === 'ru' ? 'Телефон' : 'Phone'}</p>
                      <p className="text-lg md:text-2xl font-bold">+998 90 123 45 67</p>
                    </div>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="flex items-center gap-4 md:gap-6"
                  >
                    <div className="w-12 h-12 md:w-14 md:h-14 bg-white/20 rounded-xl md:rounded-2xl flex items-center justify-center shrink-0">
                      <Send className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <div>
                      <p className="text-blue-100 text-[10px] md:text-sm font-bold uppercase tracking-widest">Telegram</p>
                      <p className="text-lg md:text-2xl font-bold">@mamun_academy</p>
                    </div>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="flex items-center gap-4 md:gap-6"
                  >
                    <div className="w-12 h-12 md:w-14 md:h-14 bg-white/20 rounded-xl md:rounded-2xl flex items-center justify-center shrink-0">
                      <Globe className="w-5 h-5 md:w-6 md:h-6" />
                    </div>
                    <div>
                      <p className="text-blue-100 text-[10px] md:text-sm font-bold uppercase tracking-widest">Email</p>
                      <p className="text-lg md:text-2xl font-bold">info@mamun.uz</p>
                    </div>
                  </motion.div>

                  <div className="flex items-start gap-4 md:gap-6 pt-6 border-t border-white/20">
                    <MapPin className="w-6 h-6 md:w-8 md:h-8 text-blue-200 mt-1 flex-shrink-0" />
                    <p className="text-base md:text-lg opacity-90">Toshkent viloyati, Toshkent tumani, Oltintepa MFY, Ma'mun Academy</p>
                  </div>
                </div>
              </div>
              {/* Decorative Background Elements - Simplified */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-400/10 rounded-full translate-y-1/2 -translate-x-1/2" />
            </div>

            {/* Form Side */}
            <div className="lg:w-1/2 p-8 sm:p-12 md:p-20 bg-white">
              <form className="space-y-4 md:space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-[10px] md:text-sm font-bold text-slate-500 uppercase tracking-widest">{t.contactName}</label>
                  <input 
                    type="text" 
                    placeholder={t.contactPlaceholderName}
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] md:text-sm font-bold text-slate-500 uppercase tracking-widest">{t.contactPhone}</label>
                  <input 
                    type="tel" 
                    placeholder={t.contactPlaceholderPhone}
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] md:text-sm font-bold text-slate-500 uppercase tracking-widest">{t.contactMessage}</label>
                  <textarea 
                    rows={4}
                    placeholder={t.contactPlaceholderMessage}
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all resize-none"
                  />
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl sm:rounded-2xl font-black py-6 sm:py-8 text-lg md:text-xl shadow-xl shadow-blue-100 transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-3">
                  {t.contactSend}
                  <Send className="w-5 h-5 md:w-6 md:h-6" />
                </Button>
              </form>
            </div>
          </div>
        </motion.div>

        {/* Map Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="mt-12 md:mt-20 rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl border-4 md:border-8 border-white h-[300px] md:h-[400px] relative"
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2990.87321564321!2d69.215!3d41.385!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDIzJzA2LjAiTiA2OcKwMTInNTQuMCJF!5e0!3m2!1sen!2suz!4v1620000000000!5m2!1sen!2suz" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>
      </div>
    </div>
  );
}
