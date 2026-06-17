'use client'
import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  ArrowRight, Code2, Layout, Globe, Sparkles, Mail,
  Github, ChevronDown, Zap, Rocket, ExternalLink,
  Download, MessageCircle, CheckCircle,
  Briefcase, Trophy
} from 'lucide-react'

const Scene3D = dynamic(() => import('@/components/Scene3D'), { ssr: false })

const services = [
  { icon: Code2, title: 'Web Development', desc: 'Custom, scalable web applications built with modern stacks (Next.js, React).', color: 'from-purple-500 to-pink-400' },
  { icon: Layout, title: 'Landing Pages', desc: 'High-converting landing pages designed to turn visitors into paying customers.', color: 'from-violet-500 to-fuchsia-400' },
  { icon: Globe, title: 'Business Websites', desc: 'Professional websites for startups, educators and local businesses that grow.', color: 'from-amber-500 to-orange-400' },
  { icon: Sparkles, title: 'AI Integrations', desc: 'Embed AI features — chatbots, content generation, smart search — into your stack.', color: 'from-purple-600 to-pink-500' },
]

const projects = [
  {
    title: 'Adhyayan Classes',
    tag: 'EdTech Platform',
    img: '/projects/adhyayan.webp',
    desc: 'Designed and developed a high-converting coaching institute website focused on lead generation, course discovery and student enquiries through WhatsApp and web forms.',
    tech: ['React', 'Node.js', 'OpenAI'],
    github: '#',
    demo: 'https://www.adhyayanclasses.in',
  },
  {
    title: 'Medi Queue',
    tag: 'Healthcare Platform',
    img: '/projects/mediqueue.webp',
    desc: 'Healthcare appointment and queue management platform helping clinics reduce waiting times and improve patient experience through real-time queue tracking.',
    tech: ['Next.js', 'Chart.js'],
    github: 'https://github.com/Ayush-2-singh/mediqueue',
    demo: 'https://mediqueue-alpha.vercel.app',
  },
  {
    title: 'Bakery Story',
    tag: 'Business Website',
    img: '/projects/bakery.webp',
    desc: 'Modern business website designed to showcase products, streamline customer enquiries and improve local visibility through SEO and mobile-first design.',
    tech: ['React', 'Supabase'],
    github: 'https://github.com/Ayush-2-singh/bakery-demo',
    demo: 'https://yy-phi-bice.vercel.app',
  },
  {
    title: 'Nayeb Vault',
    tag: 'Fashion Brand',
    img: '/projects/nayeb.webp',
    desc: 'Fashion e-commerce storefront focused on product discovery, brand presentation and online sales.',
    tech: ['React Native', 'Firebase'],
    github: 'https://github.com/Ayush-2-singh/nayeb-vault',
    demo: 'https://nayeb-vault.vercel.app/',
  },
]

const journey = [
  {
    icon: Briefcase,
    year: '2025',
    title: 'Web Developer Intern',
    subtitle: 'Techdoc Labs',
    desc: 'Worked on production web applications and frontend systems.',
    color: 'from-purple-500 to-pink-400',
  },
  {
    icon: Code2,
    year: '2025',
    title: 'Built Medi Queue',
    subtitle: 'Product',
    desc: 'Healthcare appointment and queue management platform.',
    color: 'from-violet-500 to-fuchsia-400',
  },
  {
    icon: Trophy,
    year: '2026',
    title: 'Delivered Adhyayan Classes',
    subtitle: 'Client Project',
    desc: 'Built and deployed a coaching institute website for a real client.',
    color: 'from-amber-500 to-orange-400',
  },
  {
    icon: Rocket,
    year: 'Present',
    title: 'Building Web Solutions',
    subtitle: 'AYUSH DOT WEB',
    desc: 'Creating business websites, landing pages and AI-enabled digital experiences.',
    color: 'from-purple-500 to-pink-400',
  },
]

const pricing = [
  {
    name: 'Starter',
    price: '₹10,000',
    desc: 'Perfect for local businesses and personal brands needing a clean online presence.',
    features: [
      'Up to 5 pages',
      'Mobile-responsive design',
      'WhatsApp / contact integration',
      'Basic SEO setup',
      'Delivered in 7 days',
    ],
    cta: 'Get Started',
    highlight: false,
    color: 'from-purple-500 to-violet-400',
  },
  {
    name: 'Growth',
    price: '₹35,000',
    desc: 'For startups and coaching institutes that need a high-converting, feature-rich website.',
    features: [
      'Up to 15 pages',
      'Custom animations & UI',
      'Lead capture forms + email',
      'Advanced SEO & performance',
      'CMS / admin panel',
      'Delivered in 14 days',
    ],
    cta: 'Most Popular',
    highlight: true,
    color: 'from-purple-500 to-pink-400',
  },
  {
    name: 'Premium',
    price: '₹90,000',
    desc: 'Full-scale web products — e-commerce, SaaS dashboards, AI integrations.',
    features: [
      'Unlimited pages',
      'Custom backend & database',
      'AI feature integration',
      'E-commerce / payment flow',
      'Priority support — 30 days',
      'Delivered in 21 days',
    ],
    cta: "Let's Talk",
    highlight: false,
    color: 'from-amber-500 to-orange-400',
  },
]

const WHATSAPP = 'https://wa.me/918318465090'

function Nav() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass-strong rounded-full px-6 py-3">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.9)]" />
          <span className="font-semibold tracking-[-0.04em] text-xl">AYUSH DOT WEB</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-white/70">
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#journey" className="hover:text-white transition-colors">Journey</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
          <Button className="bg-white text-black hover:bg-white/90 rounded-full text-sm font-medium px-5 h-9">
            <MessageCircle className="w-4 h-4 mr-1.5" /> WhatsApp
          </Button>
        </a>
      </div>
    </nav>
  )
}

function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const y = useTransform(scrollYProgress, [0, 1], [0, -100])

  return (
    <section ref={ref} className="relative h-screen flex items-center justify-center px-6">
      <motion.div style={{ opacity, y }} className="relative z-10 text-center max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs uppercase tracking-widest text-white/80 mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Accepting New Client Projects
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-[-0.04em] leading-[0.95] text-gradient"
        >
          I Build Websites That Turn<br />Visitors Into Customers
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-8 text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed"
        >
          Modern websites.
Real business growth.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#projects">
            <Button className="bg-white text-black hover:bg-white/90 rounded-full h-12 px-7 text-base font-medium">
              View Projects <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </a>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" className="glass border-white/15 hover:bg-white/10 text-white rounded-full h-12 px-7 text-base font-medium">
              <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp Me
            </Button>
          </a>
        </motion.div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 text-xs"
      >
        <span className="uppercase tracking-widest">Scroll to journey</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </motion.div>
    </section>
  )
}

function SectionHeader({ kicker, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8 }}
      className="max-w-3xl mx-auto text-center mb-16"
    >
      <div className="inline-block px-3 py-1 rounded-full glass text-xs uppercase tracking-widest text-purple-300 mb-5">
        {kicker}
      </div>
      <h2 className="text-4xl md:text-6xl font-semibold tracking-[-0.03em] text-gradient mb-5">{title}</h2>
      <p className="text-white/60 text-lg leading-relaxed">{subtitle}</p>
    </motion.div>
  )
}

function PortalDivider({ label }) {
  return (
    <div className="relative py-24 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="relative"
      >
        <div className=".w-56 h-56 rounded-full bg-gradient-to-br from-purple-500/40 to-pink-500/40 blur-[120px] animate-pulse-glow" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs uppercase tracking-[0.4em] text-white/40">{label}</span>
        </div>
      </motion.div>
    </div>
  )
}

function Services() {
  return (
    <section id="services" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          kicker="What I Build"
          title="Services crafted for growth"
          subtitle="Every project is designed to ship fast, look incredible, and convert visitors into customers."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative glass rounded-2xl p-7 overflow-hidden hover:border-white/20 transition-all duration-500"
            >
              <div className={`absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gradient-to-br ${s.color} opacity-20 blur-[120px] group-hover:opacity-40 transition-opacity duration-500`} />
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-5 shadow-lg`}>
                <s.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold tracking-tight mb-2">{s.title}</h3>
              <p className="text-white/55 text-sm leading-relaxed">{s.desc}</p>
              <div className="mt-5 flex items-center text-sm text-white/40 group-hover:text-white transition-colors">
                Learn more <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          kicker="Selected Work"
          title="Projects that ship & convert"
          subtitle="A glimpse into the websites and products I have crafted for ambitious founders and creators."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -16, scale: 1.04 }}
              className="group relative rounded-2xl overflow-hidden glass"
            >
              <a href={p.demo} target="_blank" rel="noopener noreferrer" className="block">
                <div className="aspect-[16/10] overflow-hidden bg-black relative">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                </div>
              </a>
              <div className="p-6">
                <div className="text-xs uppercase tracking-widest text-purple-300 mb-1">{p.tag}</div>
                <h3 className="text-xl font-semibold tracking-tight mb-1.5">{p.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed mb-4">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {p.tech.map((t) => (
                    <span key={t} className="text-[11px] px-2.5 py-1 rounded-full glass border border-white/10 text-white/70">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium px-3.5 h-8 rounded-full bg-white text-black hover:bg-white/90 transition-colors"
                  >
                    Live Demo <ExternalLink className="w-3 h-3" />
                  </a>
                  {p.github && p.github !== '#' && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium px-3.5 h-8 rounded-full glass border border-white/10 text-white/85 hover:bg-white/10 transition-colors"
                    >
                      <Github className="w-3 h-3" /> Code
                    </a>
                  )}
                </div>
              </div>
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowRight className="w-4 h-4 -rotate-45" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Journey() {
  return (
    <section id="journey" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          kicker="My Story"
          title="Professional Journey"
          subtitle="Real work. Real clients. Real outcomes."
        />
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent" />
          <div className="space-y-12">
            {journey.map((item, i) => {
              const isRight = i % 2 === 0
              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: isRight ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, delay: i * 0.1 }}
                  className={`relative flex items-start gap-6 md:gap-0 ${isRight ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Card */}
                  <div className={`ml-14 md:ml-0 md:w-[calc(50%-2.5rem)] ${isRight ? 'md:pr-10' : 'md:pl-10'}`}>
                    <div className="glass rounded-2xl p-6 hover:border-white/20 transition-all duration-500 group">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 shadow-lg`}>
                        <item.icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="text-xs uppercase tracking-widest text-purple-300 mb-1">{item.year}</div>
                      <h3 className="text-lg font-semibold tracking-tight mb-0.5">{item.title}</h3>
                      {item.subtitle && <div className="text-xs text-white/40 mb-2">{item.subtitle}</div>}
                      <p className="text-white/55 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                  {/* Dot on line */}
                  <div className="absolute left-6 md:left-1/2 top-6 -translate-x-1/2 w-3 h-3 rounded-full bg-gradient-to-br from-purple-400 to-pink-500 ring-2 ring-white/10" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function Pricing() {
  return (
    <section id="pricing" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          kicker="Transparent Pricing"
          title="Simple, honest packages"
          subtitle="No hidden costs. No scope creep. Pick a package, tell me your vision, and let's build."
        />
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {pricing.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className={`relative glass rounded-3xl p-8 overflow-hidden transition-all duration-500 flex flex-col ${plan.highlight ? 'border-purple-500/40' : ''}`}
            >
              {plan.highlight && (
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent" />
              )}
              <div className={`absolute -top-20 -right-20 w-48 h-48 rounded-full bg-gradient-to-br ${plan.color} opacity-10 blur-[120px]`} />
              {plan.highlight && (
                <div className="inline-block px-3 py-1 rounded-full text-xs uppercase tracking-widest text-purple-300 mb-4 self-start"
                  style={{ background: 'rgba(168,85,247,0.15)', border: '1px solid rgba(168,85,247,0.3)' }}
                >
                  Most Popular
                </div>
              )}
              <div className="text-sm uppercase tracking-widest text-white/40 mb-2">{plan.name}</div>
              <div className="text-4xl font-semibold tracking-tight mb-3">{plan.price}</div>
              <p className="text-white/55 text-sm leading-relaxed mb-6">{plan.desc}</p>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-white/75">
                    <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-purple-400" />
                    {f}
                  </li>
                ))}
              </ul>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                <Button
                  className={`w-full rounded-full h-11 font-medium text-white ${plan.highlight
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90'
                    : 'glass border border-white/15 hover:bg-white/10'
                    }`}
                >
                  <MessageCircle className="w-4 h-4 mr-2" /> {plan.cta}
                </Button>
              </a>
            </motion.div>
          ))}
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-white/40 text-sm mt-8"
        >
          All prices in INR. Custom requirements? <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="text-purple-300 hover:text-white transition-colors">Let's talk on WhatsApp.</a>
        </motion.p>
      </div>
    </section>
  )
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', project: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      setSent(true)
    } catch (err) {
      setSent(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto relative">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/3 w-[600px] h-[600px] rounded-full pointer-events-none">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/30 via-pink-500/20 to-transparent blur-[120px] animate-pulse-glow" />
          <div className="absolute inset-10 rounded-full bg-gradient-to-tr from-pink-500/20 to-purple-500/30 blur-2xl" />
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="relative glass-strong rounded-3xl p-8 md:p-14 z-10"
        >
          <div className="text-center mb-10">
            <div className="inline-block px-3 py-1 rounded-full glass text-xs uppercase tracking-widest text-purple-300 mb-5">
              Let&apos;s Talk
            </div>
            <h2 className="text-4xl md:text-6xl font-semibold tracking-[-0.03em] text-gradient mb-4">
              Let&apos;s Build Something Amazing
            </h2>
            <p className="text-white/60 text-lg mb-6">
              Tell me about your project. I read every message and reply within 24 hours.
            </p>
            {/* WhatsApp CTA */}
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              <Button className="rounded-full h-12 px-8 text-base font-medium text-white mb-4"
                style={{ background: '#3B82F6', boxShadow: '0 0 28px rgba(168,85,247,0.4)' }}
              >
                <MessageCircle className="w-5 h-5 mr-2" /> Chat on WhatsApp
              </Button>
            </a>
            <p className="text-white/30 text-sm">or fill the form below</p>
            {/* Contact info cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8 max-w-xl mx-auto text-left">
              {[
                { label: 'Location', value: 'Lucknow, India', icon: '📍' },
                { label: 'Email', value: 'ayushsinghtmd@gmail.com', icon: '✉️' },
                { label: 'Phone', value: '+91 83184 65090', icon: '📞' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl px-4 py-3.5"
                  style={{ background: 'rgba(168,85,247,0.07)', border: '1px solid rgba(168,85,247,0.18)' }}
                >
                  <div className="text-xs uppercase tracking-widest text-white/35 mb-1">{item.label}</div>
                  <div className="text-sm text-white/80 font-medium leading-snug">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
          <AnimatePresence mode="wait">
            {!sent ? (
              <motion.form
                key="form"
                onSubmit={submit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-4 max-w-xl mx-auto"
              >
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    required
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="bg-white/5 border-white/10 h-12 rounded-xl text-white placeholder:text-white/40"
                  />
                  <Input
                    required
                    type="email"
                    placeholder="you@email.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="bg-white/5 border-white/10 h-12 rounded-xl text-white placeholder:text-white/40"
                  />
                </div>
                <Textarea
                  required
                  placeholder="Tell me about your project..."
                  rows={5}
                  value={form.project}
                  onChange={(e) => setForm({ ...form, project: e.target.value })}
                  className="bg-white/5 border-white/10 rounded-xl text-white placeholder:text-white/40 resize-none"
                />
                <Button
                  disabled={loading}
                  type="submit"
                  className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-base font-medium shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                >
                  {loading ? 'Sending...' : <> Get Free Consultation <Rocket className="w-4 h-4 ml-2" /></>}
                </Button>
                <p className="text-center text-xs text-white/40">
                  Or email directly at{' '}
                  <a className="text-purple-300 hover:text-white" href="mailto:ayushsinghtmd@gmail.com">
                    ayushsinghtmd@gmail.com
                  </a>
                </p>
              </motion.form>
            ) : (
              <motion.div
                key="sent"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center max-w-md mx-auto py-8"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center mb-5 glow-purple">
                  <Zap className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-semibold mb-2">Message launched!</h3>
                <p className="text-white/60">Thanks for reaching out — I will reply within 24 hours.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="relative px-6 py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center">
  <span className="text-white font-bold text-[9px]"></span>
</div>
         <span className="font-semibold tracking-[-0.04em] text-xl">AYUSH DOT WEB</span>
         <span className="text-white/40 text-sm ml-2 hidden md:inline">· Ayush Singh · Lucknow, India</span>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/ayush-2-singh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 h-9 rounded-full glass border border-white/10 text-white/85 text-sm hover:bg-white/10 transition-colors"
          >
            <Github className="w-4 h-4" /> GitHub
          </a>
          <a
            href="https://docs.google.com/document/d/17TY8fPIW8vcFfnjwfT5SuwIOuDCgQEa4/edit"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 h-9 rounded-full glass border border-white/10 text-white/85 text-sm hover:bg-white/10 transition-colors"
          >
            <Download className="w-4 h-4" /> Resume
          </a>
          <a
            href="mailto:ayushsinghtmd@gmail.com"
            className="inline-flex items-center gap-2 px-4 h-9 rounded-full glass border border-white/10 text-white/85 text-sm hover:bg-white/10 transition-colors"
          >
            <Mail className="w-4 h-4" /> Email
          </a>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 h-9 rounded-full glass border border-white/10 text-white/85 text-sm hover:bg-white/10 transition-colors"
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp
          </a>
        </div>
        <div className="text-xs text-white/40">© 2026 AYUSH DOT WEB · +91 83184 65090</div>
      </div>
    </footer>
  )
}

const App = () => {
  return (
    <main className="relative w-full">
      <Scene3D />
      <div className="relative z-10">
        <Nav />
        <Hero />
        <PortalDivider label="Entering Services" />
        <Services />
        <PortalDivider label="Traveling the Tunnel" />
        <Projects />
        <PortalDivider label="Through the Portal" />
        <Journey />
        <PortalDivider label="Final Approach" />
        <Pricing />
        <PortalDivider label="Let's Connect" />
        <Contact />
        <Footer />
      </div>
    </main>
  )
}

export default App