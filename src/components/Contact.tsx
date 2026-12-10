import { useState } from 'react';
import type { FormEvent } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Send, Check, Github, Linkedin, Mail, Phone, ChevronDown } from 'lucide-react';

const socials = [
  { icon: Github, label: 'GitHub', href: 'https://github.com/olyndiradjennedora-art' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/olyndira-djenne-dora-b38254413' },
  { icon: Phone, label: 'Phone', href: 'tel:+23672166776' },
  { icon: Mail, label: 'Email', href: 'mailto:olyndiradjennedora@gmail.com' },
];

const fieldCls =
  'w-full rounded-[10px] px-4 py-3.5 text-[14px] bg-[var(--input-bg)] border border-[var(--input-border)] text-[var(--input-text)] outline-none transition-colors placeholder:text-[var(--input-placeholder)] focus:border-[var(--gold)]';

export default function Contact() {
  const { t } = useTranslation();
  const subjects = t('contact.subjects', { returnObjects: true }) as string[];
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const update = (key: keyof typeof form, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const labelCls = 'text-xs tracking-widest uppercase text-od-muted';

  return (
    <section id="contact" className="py-24 md:py-32 bg-espresso">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Colonne gauche : texte + réseaux */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-12 bg-gold opacity-50" />
              <span className="eyebrow text-[11px] text-gold">{t('contact.eyebrow')}</span>
            </div>
            <h2 className="font-display font-medium leading-[1.1] text-[clamp(2.2rem,5vw,3.6rem)] text-od-heading">
              {t('contact.heading')} <span className="text-gold">{t('contact.highlight')}</span>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-[16px] text-od-body">{t('contact.paragraph')}</p>

            <div className="mt-10">
              <p className={labelCls}>{t('contact.findOnline')}</p>
              <div className="flex items-center gap-3 mt-4">
                {socials.map(({ icon: Icon, label, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    className="flex items-center justify-center w-11 h-11 rounded-full border border-od-line text-od-body transition-colors hover:text-accent hover:border-[var(--gold)]"
                    aria-label={label}
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Colonne droite : formulaire */}
          <motion.form
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="space-y-5 rounded-2xl p-6 sm:p-8 bg-card border border-cardline"
          >
            <div className="flex flex-col gap-2">
              <label className={labelCls}>{t('contact.name')}</label>
              <input type="text" value={form.name} onChange={(e) => update('name', e.target.value)} required placeholder={t('contact.placeholderName')} className={fieldCls} />
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <label className={labelCls}>{t('contact.phone')}</label>
                <input type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder={t('contact.placeholderPhone')} className={fieldCls} />
              </div>
              <div className="flex flex-col gap-2">
                <label className={labelCls}>{t('contact.email')}</label>
                <input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} required placeholder={t('contact.placeholderEmail')} className={fieldCls} />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className={labelCls}>{t('contact.subjectLabel')}</label>
              <div className="relative">
                <select
                  value={form.subject}
                  onChange={(e) => update('subject', e.target.value)}
                  required
                  className={`${fieldCls} appearance-none cursor-pointer ${form.subject ? 'text-od-heading' : 'text-od-muted'}`}
                >
                  <option value="" disabled>{t('contact.chooseSubject')}</option>
                  {subjects.map((s) => (
                    <option key={s} value={s} className="text-[#1C1410]">{s}</option>
                  ))}
                </select>
                <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-od-muted" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className={labelCls}>{t('contact.message')}</label>
              <textarea value={form.message} onChange={(e) => update('message', e.target.value)} required rows={5} placeholder={t('contact.placeholderMessage')} className={`${fieldCls} resize-none`} />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full flex items-center justify-center gap-3 px-8 py-4 text-xs font-semibold tracking-[0.15em] uppercase rounded-full text-[#2a0e18] ${
                sent ? 'bg-[#6DA063]' : 'bg-gradient-to-br from-gold-1 to-gold-2'
              }`}
            >
              {sent ? (<><Check size={15} strokeWidth={3} /> {t('contact.sent')}</>) : (<><Send size={14} /> {t('contact.sendMessage')}</>)}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
