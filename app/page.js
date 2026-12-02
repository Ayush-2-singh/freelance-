'use client'
import dynamic from 'next/dynamic'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Button } from '@/components/ui/button'
import {
  ArrowRight, Code2, Layout, Globe, Sparkles, Mail,
  ChevronDown, Rocket, ExternalLink,
  MessageCircle, CheckCircle,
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
    title: "Aazam Sir",
    tag: "HTML",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 aazam-sir.",
    tech: ["HTML"],
    demo: "https://github.com/Ayush-2-singh/aazam-sir",
  },
  {
    title: "Adhyayan",
    tag: "Coaching Institute",
    img: "/projects/adhyayan.webp",
    desc: "Np sir institue",
    tech: ["HTML"],
    demo: "https://www.adhyayanclasses.in",
  },
  {
    title: "Adhyayan Claases",
    tag: "Coaching Institute",
    img: "/projects/adhyayan.webp",
    desc: "np sir project",
    tech: ["Web"],
    demo: "https://www.adhyayanclasses.in",
  },
  {
    title: "Astira",
    tag: "Web App",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 astira.",
    tech: ["TypeScript"],
    demo: "https://github.com/Ayush-2-singh/astira",
  },
  {
    title: "Bakery Demo",
    tag: "Business Website",
    img: "/projects/bakery.webp",
    desc: "Project built by Ayush Singh \u2014 bakery-demo.",
    tech: ["HTML"],
    demo: "https://github.com/Ayush-2-singh/bakery-demo",
  },
  {
    title: "Campuses Connect",
    tag: "Community Platform",
    img: "/projects/campus.webp",
    desc: "Project built by Ayush Singh \u2014 campuses-connect.",
    tech: ["TypeScript"],
    demo: "https://campus-connect-zeta-two.vercel.app",
  },
  {
    title: "Career Assessment.",
    tag: "Career Tool",
    img: "/projects/placeholder.jpg",
    desc: "CAREER BASED FUTURE ASSESSMENT THROUGH QUESTION",
    tech: ["JavaScript"],
    demo: "https://github.com/Ayush-2-singh/CAREER-ASSESSMENT.",
  },
  {
    title: "Chat Gpt",
    tag: "Project",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 chat-gpt-.",
    tech: ["Web"],
    demo: "https://github.com/Ayush-2-singh/chat-gpt-",
  },
  {
    title: "Clinic Manager",
    tag: "Healthcare",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 clinic-manager-.",
    tech: ["HTML"],
    demo: "https://github.com/Ayush-2-singh/clinic-manager-",
  },
  {
    title: "Dreamz",
    tag: "Business Website",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 dreamz.",
    tech: ["HTML"],
    demo: "https://github.com/Ayush-2-singh/dreamz",
  },
  {
    title: "Fashion",
    tag: "Fashion Brand",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 fashion.",
    tech: ["HTML"],
    demo: "https://github.com/Ayush-2-singh/fashion",
  },
  {
    title: "Fsda Compliance Page",
    tag: "Compliance Page",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 FSDA-Compliance-Page.",
    tech: ["JavaScript"],
    demo: "https://lapetos-fsda.vercel.app",
  },
  {
    title: "Furniwood",
    tag: "Furniture",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 furniwood.",
    tech: ["TypeScript"],
    demo: "https://github.com/Ayush-2-singh/furniwood",
  },
  {
    title: "Gift Town",
    tag: "Business Website",
    img: "/projects/placeholder.jpg",
    desc: "website for gift town near Lulu mall",
    tech: ["HTML"],
    demo: "https://github.com/Ayush-2-singh/gift-town",
  },
  {
    title: "Guess Bot",
    tag: "Bot",
    img: "/projects/placeholder.jpg",
    desc: "guess-bot",
    tech: ["Python"],
    demo: "https://guess-bot-ten.vercel.app",
  },
  {
    title: "Hare Krishna",
    tag: "HTML",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 hare-krishna.",
    tech: ["HTML"],
    demo: "https://github.com/Ayush-2-singh/hare-krishna",
  },
  {
    title: "Healdotindia",
    tag: "Healthcare",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 HealDotIndia.",
    tech: ["HTML"],
    demo: "https://github.com/Ayush-2-singh/HealDotIndia",
  },
  {
    title: "Healdotindia2",
    tag: "Healthcare",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 healdotindia2.",
    tech: ["Web"],
    demo: "https://github.com/Ayush-2-singh/healdotindia2",
  },
  {
    title: "Health Stealth",
    tag: "Healthcare",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 health-stealth-.",
    tech: ["TypeScript"],
    demo: "https://hyper-stealth.vercel.app",
  },
  {
    title: "Hexfront",
    tag: "Game",
    img: "/projects/placeholder.jpg",
    desc: "Multiplayer browser-based hex strategy game \u2014 10 players, 15 min matches",
    tech: ["TypeScript"],
    demo: "https://github.com/Ayush-2-singh/hexfront",
  },
  {
    title: "Homeopathic",
    tag: "Healthcare",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 homeopathic.",
    tech: ["JavaScript"],
    demo: "https://homeo-prototype.vercel.app",
  },
  {
    title: "Izumi",
    tag: "HTML",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 izumi-.",
    tech: ["HTML"],
    demo: "https://github.com/Ayush-2-singh/izumi-",
  },
  {
    title: "Mediqueue",
    tag: "Healthcare",
    img: "/projects/mediqueue.webp",
    desc: "Project built by Ayush Singh \u2014 mediqueue.",
    tech: ["HTML"],
    demo: "https://github.com/Ayush-2-singh/mediqueue",
  },
  {
    title: "Music Bot",
    tag: "Bot",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 music-bot.",
    tech: ["Python"],
    demo: "https://github.com/Ayush-2-singh/music-bot",
  },
  {
    title: "Nayeb Vault",
    tag: "Fashion Brand",
    img: "/projects/nayeb.webp",
    desc: "first commit",
    tech: ["HTML"],
    demo: "https://github.com/Ayush-2-singh/nayeb-vault",
  },
  {
    title: "News Api End Sem Project",
    tag: "JavaScript",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 news-api-end-sem-project.",
    tech: ["JavaScript"],
    demo: "https://github.com/Ayush-2-singh/news-api-end-sem-project",
  },
  {
    title: "Orbit Guard",
    tag: "Space Domain",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 orbit_guard.",
    tech: ["TypeScript"],
    demo: "https://github.com/Ayush-2-singh/orbit_guard",
  },
  {
    title: "Orbit Guard2",
    tag: "Space Domain",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 orbit_guard2.",
    tech: ["TypeScript"],
    demo: "https://orbitguard2.vercel.app",
  },
  {
    title: "Real Heal",
    tag: "Healthcare",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 real-heal.",
    tech: ["HTML"],
    demo: "https://github.com/Ayush-2-singh/real-heal",
  },
  {
    title: "Recomfee",
    tag: "Furniture Brand",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 recomfee.",
    tech: ["TypeScript"],
    demo: "https://recomfee-one-pager.vercel.app",
  },
  {
    title: "Scholar S Den",
    tag: "Coaching Institute",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 scholar-s-den.",
    tech: ["HTML"],
    demo: "https://github.com/Ayush-2-singh/scholar-s-den",
  },
  {
    title: "Slayish",
    tag: "Agency",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 slayish.",
    tech: ["HTML"],
    demo: "https://github.com/Ayush-2-singh/slayish",
  },
  {
    title: "Slayish Website",
    tag: "Agency",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 slayish-website.",
    tech: ["TypeScript"],
    demo: "https://slayish-website.vercel.app",
  },
  {
    title: "Sri Jwellery",
    tag: "TypeScript",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 sri-jwellery.",
    tech: ["TypeScript"],
    demo: "https://github.com/Ayush-2-singh/sri-jwellery",
  },
  {
    title: "Synapse Choaching",
    tag: "Coaching Institute",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 synapse-choaching.",
    tech: ["TypeScript"],
    demo: "https://github.com/Ayush-2-singh/synapse-choaching",
  },
  {
    title: "The Decent Saloon",
    tag: "Project",
    img: "/projects/placeholder.jpg",
    desc: "lulu wala saloon men,women",
    tech: ["Web"],
    demo: "https://github.com/Ayush-2-singh/The-decent-saloon",
  },
  {
    title: "Toggle",
    tag: "HTML",
    img: "/projects/placeholder.jpg",
    desc: "website with toggle effect",
    tech: ["HTML"],
    demo: "https://github.com/Ayush-2-singh/Toggle",
  },
  {
    title: "Urban Nest",
    tag: "HTML",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 Urban-nest-.",
    tech: ["HTML"],
    demo: "https://github.com/Ayush-2-singh/Urban-nest-",
  },
  {
    title: "Vaisali Tyre",
    tag: "Business Website",
    img: "/projects/placeholder.jpg",
    desc: "Project built by Ayush Singh \u2014 vaisali-tyre.",
    tech: ["HTML"],
    demo: "https://github.com/Ayush-2-singh/vaisali-tyre",
  },
  {
    title: "You Are an Ai Job Application",
    tag: "Python",
    img: "/projects/placeholder.jpg",
    desc: "you-are-an-ai-job-application",
    tech: ["Python"],
    demo: "https://github.com/Ayush-2-singh/you-are-an-ai-job-application",
  },
  {
    title: 'Pal Dairy',
    tag: 'Mithai & Cake Boutique',
    img: '/projects/placeholder.jpg',
    desc: 'Marketing site for a family sweet shop and bakery in Lucknow — sweets, cakes, hampers, menu and WhatsApp ordering.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind'],
    demo: 'https://pal-dairy-eta.vercel.app',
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

const priceRanges = [
  {
    range: '₹9,999',
    maintenance: '₹2,000 / month',
    label: 'Starter / Local Business',
    desc: 'Clean, mobile-first websites for local businesses, shops, libraries and personal brands — everything you need to look professional online.',
    includes: ['Up to 5 pages', 'Mobile-responsive design', 'WhatsApp / contact integration', 'Basic SEO setup', 'Delivered in 7 days'],
    projects: [
      { title: 'Vaishnavi Tyre', tag: 'Business Website', demo: 'https://vaisali-tyre.vercel.app' },
      { title: 'Bakery Story', tag: 'Business Website', demo: 'https://yy-phi-bice.vercel.app' },
      { title: 'Hare Krishna Library', tag: 'Study Library', demo: 'https://hare-krishna-peach.vercel.app' },
      { title: 'Dreamz Mansion', tag: 'Banquet & Restaurant', demo: 'https://dreamz-eight.vercel.app' },
      { title: 'Gift Town', tag: 'Party Store', demo: 'https://gift-town-nu.vercel.app' },
      { title: 'Azam Khan', tag: 'Personal Brand', demo: 'https://azam-sir-website.vercel.app' },
      { title: 'Nayeb Vault', tag: 'Fashion Storefront', demo: 'https://nayeb-vault.vercel.app' },
    ],
    highlight: false,
    color: 'from-purple-500 to-violet-400',
  },
  {
    range: '₹24,999',
    maintenance: '₹5,000 / month',
    label: 'Coaching / Growing Business',
    desc: 'High-converting websites with custom UI, enquiry forms, WhatsApp integration and CMS — built to turn visitors into admissions and enquiries.',
    includes: ['Up to 15 pages', 'Custom animations & UI', 'Admissions & enquiry forms', 'WhatsApp integration', 'Advanced SEO & performance', 'CMS / admin panel', 'Delivered in 14 days'],
    projects: [
      { title: 'Adhyayan Classes', tag: 'Coaching Institute', demo: 'https://www.adhyayanclasses.in' },
      { title: "Scholar's Den", tag: 'Coaching Institute', demo: 'https://adhyayan-fresh.vercel.app' },
      { title: 'Synapse Institute', tag: 'Coaching Institute', demo: 'https://synapse-final-ten.vercel.app' },
      { title: 'Hyper Stealth', tag: 'Tech Company', demo: 'https://hyper-stealth.vercel.app' },
    ],
    highlight: true,
    color: 'from-purple-500 to-pink-400',
  },
  {
    range: '₹49,999',
    maintenance: '₹10,000 / month',
    label: 'Platforms & Products',
    desc: 'Full platforms with auth, databases and real-time features — built with modern stacks and scaled for real users.',
    includes: ['Custom backend & database', 'User auth & roles', 'Real-time features', 'Scalable architecture', 'Priority support'],
    projects: [
      { title: 'Campus Connect', tag: 'Community Platform', demo: 'https://campus-connect-zeta-two.vercel.app' },
      { title: 'Medi Queue', tag: 'Healthcare Platform', demo: 'https://mediqueue-alpha.vercel.app' },
      { title: 'Orbit Guard 2', tag: 'Space Domain', demo: 'https://orbitguard2.vercel.app' },
    ],
    highlight: false,
    color: 'from-violet-500 to-fuchsia-400',
  },
  {
    range: '₹99,999',
    maintenance: '₹20,000 / month',
    label: 'Custom & Enterprise',
    desc: 'E-commerce, SaaS dashboards, AI integrations and complex products — with dedicated planning and priority support. Priced after a free consultation.',
    includes: ['Unlimited pages', 'E-commerce / payment flow', 'AI feature integration', 'Custom architecture & planning', 'Priority support — 30 days'],
    projects: [],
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
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          kicker="Projects & Pricing"
          title="Every project, priced by range"
          subtitle="Pick the range that fits your budget — every project I have built falls into one of these, and so will yours."
        />
        <div className="space-y-8 max-w-5xl mx-auto">
          {priceRanges.map((range, i) => (
            <motion.div
              key={range.range}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
              whileHover={{ y: -4 }}
              className={`relative glass rounded-3xl p-8 md:p-10 overflow-hidden transition-all duration-500 ${range.highlight ? 'border-purple-500/40' : ''}`}
            >
              {range.highlight && (
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent" />
              )}
              <div className={`absolute -top-24 -right-24 w-56 h-56 rounded-full bg-gradient-to-br ${range.color} opacity-10 blur-[120px]`} />
              <div className="relative flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-5">
                <div>
                  <div className="text-sm uppercase tracking-widest text-white/40 mb-1">{range.label}</div>
                  <div className="text-4xl font-semibold tracking-tight text-gradient">{range.range}</div>
                  <div className="text-sm text-white/60 mt-1">+ {range.maintenance} maintenance</div>
                </div>
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                  <Button
                    className={`rounded-full h-11 px-6 font-medium text-white ${range.highlight
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90'
                      : 'glass border border-white/15 hover:bg-white/10'
                      }`}
                  >
                    <MessageCircle className="w-4 h-4 mr-2" /> Get a Quote
                  </Button>
                </a>
              </div>
              <p className="relative text-white/55 text-sm leading-relaxed mb-6 max-w-2xl">{range.desc}</p>
              <div className="relative flex flex-wrap gap-2 mb-7">
                {range.includes.map((f) => (
                  <span key={f} className="inline-flex items-center gap-1.5 text-[11px] px-3 py-1.5 rounded-full glass border border-white/10 text-white/70">
                    <CheckCircle className="w-3.5 h-3.5 text-purple-400" /> {f}
                  </span>
                ))}
              </div>
              {range.projects.length > 0 && (
                <div className="relative grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {range.projects.map((p) => (
                    <a
                      key={p.title}
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group rounded-2xl p-4 border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] hover:border-white/25 transition-all duration-300"
                    >
                      <div className="text-[10px] uppercase tracking-widest text-purple-300/80 mb-1">{p.tag}</div>
                      <div className="text-sm font-semibold tracking-tight group-hover:text-white transition-colors flex items-center justify-between gap-2">
                        {p.title}
                        <ExternalLink className="w-3.5 h-3.5 text-white/30 group-hover:text-purple-300 transition-colors flex-shrink-0" />
                      </div>
                    </a>
                  ))}
                </div>
              )}
              {range.projects.length === 0 && (
                <div className="relative rounded-2xl p-5 border border-dashed border-white/15 bg-white/[0.02] text-white/45 text-sm">
                  Your project could be here — e-commerce, SaaS, AI — tell me what you are building.
                </div>
              )}
            </motion.div>
          ))}
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-white/40 text-sm mt-10"
        >
          Not sure which range fits? <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="text-purple-300 hover:text-white transition-colors">Tell me about your project on WhatsApp</a> and I will quote you in a day.
        </motion.p>
      </div>
    </section>
  )
}

function Contact() {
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
            {/* Contact info cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8 max-w-xl mx-auto text-left">
              {[
                { label: 'Location', value: 'Lucknow, India', icon: '📍' },
                { label: 'Email', value: 'ayushsinghtmd@gmail.com', icon: '✉️' },
                { label: 'Phone', value: '+91 83184 65090', icon: '📞' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl px-4 py-3.5 min-w-0"
                  style={{ background: 'rgba(168,85,247,0.07)', border: '1px solid rgba(168,85,247,0.18)' }}
                >
                  <div className="text-xs uppercase tracking-widest text-white/35 mb-1">{item.label}</div>
                  <div className="text-sm text-white/80 font-medium leading-snug break-all">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
            <p className="text-center text-xs text-white/40 mt-8">
              Or email directly at{' '}
              <a className="text-purple-300 hover:text-white" href="mailto:ayushsinghtmd@gmail.com">
                ayushsinghtmd@gmail.com
              </a>
            </p>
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