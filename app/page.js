'use client'
import dynamic from 'next/dynamic'
import { useRef } from 'react'
import { articles } from '@/lib/articles'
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
    title: "Campuses Connect",
    tag: "Community Platform",
    img: "/projects/campus.webp",
    desc: "Project built by Ayush Singh \\u2014 campuses-connect.",
    tech: ["TypeScript"],
    demo: "https://campus-connect-zeta-two.vercel.app",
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
    title: "Mediqueue",
    tag: "Healthcare",
    img: "/projects/mediqueue.webp",
    desc: "Project built by Ayush Singh \\u2014 mediqueue.",
    tech: ["HTML"],
    demo: "https://mediqueue-alpha.vercel.app",
  },
  {
    title: "Sri Jwellery",
    tag: "TypeScript",
    img: "/projects/srijewellery.jpg",
    desc: "Project built by Ayush Singh \\u2014 sri-jwellery.",
    tech: ["TypeScript"],
    demo: "https://sri-jewellery-five.vercel.app",
  },
  {
    title: "Recomfee",
    tag: "Furniture Brand",
    img: "/projects/recomfee.jpg",
    desc: "Project built by Ayush Singh \\u2014 recomfee.",
    tech: ["TypeScript"],
    demo: "https://recomfee-one-pager.vercel.app",
  },
  {
    title: "Pal Dairy",
    tag: "Mithai & Cake Boutique",
    img: "/projects/paldairy.jpg",
    desc: "Marketing site for a family sweet shop and bakery in Lucknow \u2014 sweets, cakes, hampers, menu and WhatsApp ordering.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind"],
    demo: "https://pal-dairy-eta.vercel.app",
  },
  {
    title: "Nayeb Vault",
    tag: "Fashion Brand",
    img: "/projects/nayeb.webp",
    desc: "first commit",
    tech: ["HTML"],
    demo: "https://nayeb-vault.vercel.app",
  },
  {
    title: "Health Stealth",
    tag: "Healthcare",
    img: "/projects/hyperstealth.jpg",
    desc: "Project built by Ayush Singh \\u2014 health-stealth-.",
    tech: ["TypeScript"],
    demo: "https://hyper-stealth.vercel.app",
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
    range: "\u20b99,999",
    maintenance: "\u20b92,000 / month",
    label: "Starter / Local Business",
    desc: "Clean, mobile-first websites for local businesses, shops, libraries and personal brands \u2014 everything you need to look professional online.",
    includes: ["Up to 5 pages", "Mobile-responsive design", "WhatsApp / contact integration", "Basic SEO setup", "Delivered in 7 days"],
    projects: [
      { title: "Vaishnavi Tyre", tag: "Business Website", demo: "https://vaisali-tyre.vercel.app" },
      { title: "Bakery Story", tag: "Business Website", demo: "https://yy-phi-bice.vercel.app" },
      { title: "Hare Krishna Library", tag: "Study Library", demo: "https://hare-krishna-peach.vercel.app" },
      { title: "Dreamz Mansion", tag: "Banquet & Restaurant", demo: "https://dreamz-eight.vercel.app" },
      { title: "Gift Town", tag: "Party Store", demo: "https://gift-town-nu.vercel.app" },
      { title: "Azam Khan", tag: "Personal Brand", demo: "https://azam-sir-website.vercel.app" },
      { title: "Nayeb Vault", tag: "Fashion Storefront", demo: "https://nayeb-vault.vercel.app" },
      { title: "Aazam Sir", tag: "HTML", demo: "https://azam-sir-website.vercel.app" },
      { title: "Bakery Demo", tag: "Business Website", demo: "https://yy-phi-bice.vercel.app" },
      { title: "Chat Gpt", tag: "Project", demo: "https://github.com/Ayush-2-singh/chat-gpt-" },
      { title: "Clinic Manager", tag: "Healthcare", demo: "https://github.com/Ayush-2-singh/clinic-manager-" },
      { title: "Dreamz", tag: "Business Website", demo: "https://dreamz-eight.vercel.app" },
      { title: "Fashion", tag: "Fashion Brand", demo: "https://github.com/Ayush-2-singh/fashion" },
      { title: "Hare Krishna", tag: "HTML", demo: "https://hare-krishna-peach.vercel.app" },
      { title: "Healdotindia", tag: "Healthcare", demo: "https://github.com/Ayush-2-singh/HealDotIndia" },
      { title: "Healdotindia2", tag: "Healthcare", demo: "https://github.com/Ayush-2-singh/healdotindia2" },
      { title: "Izumi", tag: "HTML", demo: "https://github.com/Ayush-2-singh/izumi-" },
      { title: "Music Bot", tag: "Bot", demo: "https://github.com/Ayush-2-singh/music-bot" },
      { title: "Real Heal", tag: "Healthcare", demo: "https://github.com/Ayush-2-singh/real-heal" },
      { title: "The Decent Saloon", tag: "Project", demo: "https://github.com/Ayush-2-singh/The-decent-saloon" },
      { title: "Toggle", tag: "HTML", demo: "https://github.com/Ayush-2-singh/Toggle" },
      { title: "Urban Nest", tag: "HTML", demo: "https://github.com/Ayush-2-singh/Urban-nest-" },
      { title: "Vaisali Tyre", tag: "Business Website", demo: "https://vaisali-tyre.vercel.app" },
      { title: "You Are an Ai Job Application", tag: "Python", demo: "https://github.com/Ayush-2-singh/you-are-an-ai-job-application" },
    ],
    highlight: false,
    color: "from-purple-500 to-violet-400",
  },
  {
    range: "\u20b924,999",
    maintenance: "\u20b95,000 / month",
    label: "Coaching / Growing Business",
    desc: "High-converting websites with custom UI, enquiry forms, WhatsApp integration and CMS \u2014 built to turn visitors into admissions and enquiries.",
    includes: ["Up to 15 pages", "Custom animations & UI", "Admissions & enquiry forms", "WhatsApp integration", "Advanced SEO & performance", "CMS / admin panel", "Delivered in 14 days"],
    projects: [
      { title: "Adhyayan Classes", tag: "Coaching Institute", demo: "https://www.adhyayanclasses.in" },
      { title: "Synapse Institute", tag: "Coaching Institute", demo: "https://synapse-final-ten.vercel.app" },
      { title: "Hyper Stealth", tag: "Tech Company", demo: "https://hyper-stealth.vercel.app" },
      { title: "Adhyayan Claases", tag: "Coaching Institute", demo: "https://www.adhyayanclasses.in" },
      { title: "Astira", tag: "Web App", demo: "https://github.com/Ayush-2-singh/astira" },
      { title: "Homeopathic", tag: "Healthcare", demo: "https://homeo-prototype.vercel.app" },
      { title: "Scholar S Den", tag: "Coaching Institute", demo: "https://adhyayan-fresh.vercel.app" },
      { title: "Synapse Choaching", tag: "Coaching Institute", demo: "https://synapse-final-ten.vercel.app" },
    ],
    highlight: true,
    color: "from-purple-500 to-pink-400",
  },
  {
    range: "\u20b949,999",
    maintenance: "\u20b910,000 / month",
    label: "Platforms & Products",
    desc: "Full platforms with auth, databases and real-time features \u2014 built with modern stacks and scaled for real users.",
    includes: ["Custom backend & database", "User auth & roles", "Real-time features", "Scalable architecture", "Priority support"],
    projects: [
      { title: "Campus Connect", tag: "Community Platform", demo: "https://campus-connect-zeta-two.vercel.app" },
      { title: "Medi Queue", tag: "Healthcare Platform", demo: "https://mediqueue-alpha.vercel.app" },
      { title: "Orbit Guard 2", tag: "Space Domain", demo: "https://orbitguard2.vercel.app" },
      { title: "Career Assessment.", tag: "Career Tool", demo: "https://github.com/Ayush-2-singh/CAREER-ASSESSMENT." },
      { title: "Fsda Compliance Page", tag: "Compliance Page", demo: "https://lapetos-fsda.vercel.app" },
      { title: "Furniwood", tag: "Furniture", demo: "https://furniwood.vercel.app" },
      { title: "Guess Bot", tag: "Bot", demo: "https://guess-bot-ten.vercel.app" },
      { title: "Hexfront", tag: "Game", demo: "https://github.com/Ayush-2-singh/hexfront" },
      { title: "News Api End Sem Project", tag: "JavaScript", demo: "https://github.com/Ayush-2-singh/news-api-end-sem-project" },
      { title: "Orbit Guard", tag: "Space Domain", demo: "https://github.com/Ayush-2-singh/orbit_guard" },
      { title: "Orbit Guard2", tag: "Space Domain", demo: "https://orbitguard2.vercel.app" },
      { title: "Slayish", tag: "Agency", demo: "https://slayish-website.vercel.app" },
      { title: "Slayish Website", tag: "Agency", demo: "https://slayish-website.vercel.app" },
    ],
    highlight: false,
    color: "from-violet-500 to-fuchsia-400",
  },
  {
    range: "\u20b999,999",
    maintenance: "\u20b920,000 / month",
    label: "Custom & Enterprise",
    desc: "E-commerce, SaaS dashboards, AI integrations and complex products \u2014 with dedicated planning and priority support. Priced after a free consultation.",
    includes: ["Unlimited pages", "E-commerce / payment flow", "AI feature integration", "Custom architecture & planning", "Priority support \u2014 30 days"],
    projects: [
    ],
    highlight: false,
    color: "from-amber-500 to-orange-400",
  },
]

const faqs = [
  { q: 'How much does a website cost?', a: 'Projects start at ₹9,999 for starter sites and go up to ₹99,999+ for full platforms. Every quote includes a clear scope and a fixed price — no surprises. Maintenance plans start at ₹2,000/month.' },
  { q: 'How long does a project take?', a: 'Starter sites ship in ~7 days, growing-business sites in ~14 days, and platforms in 3–6 weeks depending on scope. Timelines are agreed before we start.' },
  { q: 'Do you provide hosting and domain?', a: 'Yes — I can set up hosting (Vercel/Netlify) and connect your custom domain (.com/.in). Domain registration cost is separate and paid by you.' },
  { q: 'Can I update the content myself?', a: 'For CMS-enabled projects, yes — you get an admin panel to edit text, images and products. For static sites, I handle updates or train you on the basics.' },
  { q: 'Do you work with clients outside Lucknow?', a: 'Absolutely. I work remotely with clients across India. All communication happens over WhatsApp, email and video calls.' },
  { q: 'What is included in maintenance?', a: 'Hosting monitoring, security updates, small content changes, bug fixes and priority support. Bigger feature additions are quoted separately.' },
  { q: 'How do we get started?', a: 'Send me a WhatsApp message describing your project. I reply within 24 hours with questions, a quote and a timeline. No obligation.' },
  { q: 'Do you offer a free consultation?', a: 'Yes — the first call to understand your needs is free. You only pay once we agree on scope and price.' },
]

function Faq() {
  return (
    <section id="faq" className="relative py-32 px-6">
      <div className="max-w-3xl mx-auto">
        <SectionHeader
          kicker="Questions & Answers"
          title="Frequently asked"
          subtitle="Everything you need to know before we start building."
        />
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <motion.details
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group glass rounded-2xl px-6 py-4 cursor-pointer"
            >
              <summary className="flex items-center justify-between gap-4 list-none font-semibold tracking-tight text-white/90">
                {f.q}
                <span className="text-purple-300 text-xl transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-white/60 text-sm leading-relaxed">{f.a}</p>
            </motion.details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Articles() {
  return (
    <section id="articles" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          kicker="Writing"
          title="Articles & notes"
          subtitle="Thoughts on web, business and shipping real products."
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((a, i) => (
            <motion.a
              key={a.slug}
              href={`/blog/${a.slug}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -6 }}
              className="group glass rounded-2xl p-6 flex flex-col justify-between hover:border-white/20 transition-all duration-500"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] uppercase tracking-widest text-purple-300">{a.tag}</span>
                  <span className="text-[10px] text-white/40">{a.date}</span>
                </div>
                <h3 className="text-lg font-semibold tracking-tight mb-2 group-hover:text-white transition-colors">{a.title}</h3>
                <p className="text-white/55 text-sm leading-relaxed">{a.excerpt}</p>
              </div>
              <div className="mt-5 text-sm text-purple-300 group-hover:text-white transition-colors flex items-center gap-1">
                Read more <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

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


const stats = [
  { value: '40+', label: 'Projects shipped' },
  { value: '30+', label: 'Happy clients' },
  { value: '2+', label: 'Years building' },
  { value: '100%', label: 'On-time delivery' },
]

const processSteps = [
  { n: '01', title: 'Discover', desc: 'We talk about your business, goals and users. I ask the right questions and turn them into a clear scope.' },
  { n: '02', title: 'Design', desc: 'Wireframes and a high-fidelity design you can click through before a single line of code is written.' },
  { n: '03', title: 'Build', desc: 'Clean, fast, mobile-first code. Weekly updates so you always know where we stand.' },
  { n: '04', title: 'Launch & support', desc: 'Deploy, test, hand over, and stay on for maintenance and growth.' },
]

const techStack = [
  'Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Supabase', 'PostgreSQL',
  'MongoDB', 'Framer Motion', 'GSAP', 'Three.js', 'Vercel', 'Resend', 'OpenAI',
]

const testimonials = [
  { name: 'Adhyayan Classes', role: 'Coaching Institute, Lucknow', quote: 'Ayush delivered our website in 14 days and it started generating WhatsApp enquiries from day one. Highly recommended.', rating: 5 },
  { name: 'Nayeb Vault', role: 'Fashion Brand', quote: 'Clean design, fast loading and exactly what we asked for. The site elevated our brand presence online.', rating: 5 },
  { name: 'Campus Connect', role: 'Community Platform', quote: 'Built a full platform with auth, feeds and real-time features. Solid engineering and great communication.', rating: 5 },
  { name: 'Medi Queue', role: 'Healthcare Platform', quote: 'Reduced patient waiting times with a real-time queue system. Delivered on time and within budget.', rating: 5 },
]

function Stats() {
  return (
    <section className="relative py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className="glass rounded-2xl p-6 text-center"
          >
            <div className="text-4xl md:text-5xl font-semibold tracking-tight text-gradient">{s.value}</div>
            <div className="mt-2 text-xs uppercase tracking-widest text-white/50">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-block px-3 py-1 rounded-full glass text-xs uppercase tracking-widest text-purple-300 mb-5">About me</div>
          <h2 className="text-4xl md:text-6xl font-semibold tracking-[-0.03em] text-gradient mb-5">I am Ayush Singh, a freelance web developer from Lucknow.</h2>
          <p className="text-white/60 text-lg leading-relaxed mb-4">
            I build modern, high-converting websites and web applications for startups, educators, local businesses and founders. My focus is on shipping fast, looking incredible and turning visitors into customers.
          </p>
          <p className="text-white/60 text-lg leading-relaxed mb-6">
            I work end-to-end: discovery, design, development, deployment and ongoing support. No middlemen, no agencies — just direct collaboration over WhatsApp and email.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              <Button className="bg-white text-black hover:bg-white/90 rounded-full h-11 px-6 font-medium">Let's talk</Button>
            </a>
            <a href="mailto:ayushsinghtmd@gmail.com">
              <Button variant="outline" className="glass border-white/15 hover:bg-white/10 text-white rounded-full h-11 px-6 font-medium">Email me</Button>
            </a>
          </div>
        </div>
        <div className="glass rounded-3xl p-8">
          <div className="text-xs uppercase tracking-widest text-white/40 mb-4">What I value</div>
          <ul className="space-y-4">
            {['Speed without cutting corners', 'Clear communication, weekly updates', 'Fixed price, fixed timeline', 'Mobile-first, accessible, fast', 'Long-term support after launch'].map((v) => (
              <li key={v} className="flex items-start gap-3 text-white/70">
                <span className="text-purple-400 mt-1">✓</span>
                <span>{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section id="process" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader kicker="How I work" title="A simple, transparent process" subtitle="From first message to launch — clear steps, no surprises." />
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {processSteps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass rounded-2xl p-7 relative overflow-hidden"
            >
              <div className="text-5xl font-semibold tracking-tight text-white/10 mb-4">{s.n}</div>
              <h3 className="text-xl font-semibold tracking-tight mb-2">{s.title}</h3>
              <p className="text-white/55 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TechStack() {
  return (
    <section className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <div className="inline-block px-3 py-1 rounded-full glass text-xs uppercase tracking-widest text-purple-300 mb-5">Tools I use</div>
        <h2 className="text-3xl md:text-5xl font-semibold tracking-[-0.03em] text-gradient mb-8">Modern stack, production-ready</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {techStack.map((t) => (
            <span key={t} className="px-4 py-2 rounded-full glass border border-white/10 text-sm text-white/70">{t}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section id="testimonials" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader kicker="Kind words" title="What clients say" subtitle="Real feedback from real projects." />
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
              className="glass rounded-2xl p-7"
            >
              <div className="flex gap-1 mb-4 text-amber-400">{'★'.repeat(t.rating)}</div>
              <p className="text-white/70 leading-relaxed mb-5">"{t.quote}"</p>
              <div>
                <div className="font-semibold tracking-tight">{t.name}</div>
                <div className="text-xs text-white/40">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactForm() {
  return (
    <section id="contact" className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-4xl mx-auto relative">
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/3 w-[600px] h-[600px] rounded-full pointer-events-none">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-500/30 via-pink-500/20 to-transparent blur-[120px] animate-pulse-glow" />
        </div>
        <div className="relative glass-strong rounded-3xl p-8 md:p-14 z-10">
          <div className="text-center mb-10">
            <div className="inline-block px-3 py-1 rounded-full glass text-xs uppercase tracking-widest text-purple-300 mb-5">Let's Talk</div>
            <h2 className="text-4xl md:text-6xl font-semibold tracking-[-0.03em] text-gradient mb-4">Let's Build Something Amazing</h2>
            <p className="text-white/60 text-lg mb-6">Tell me about your project. I read every message and reply within 24 hours.</p>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              <Button className="rounded-full h-12 px-8 text-base font-medium text-white mb-4" style={{ background: '#3B82F6', boxShadow: '0 0 28px rgba(168,85,247,0.4)' }}>
                <MessageCircle className="w-5 h-5 mr-2" /> Chat on WhatsApp
              </Button>
            </a>
          </div>
          <form className="max-w-xl mx-auto space-y-4" onSubmit={(e) => { e.preventDefault(); const d = new FormData(e.currentTarget); const name = d.get('name'); const email = d.get('email'); const msg = d.get('message'); window.location.href = `mailto:ayushsinghtmd@gmail.com?subject=Project enquiry from ${name}&body=${encodeURIComponent(msg + '\n\nFrom: ' + name + ' (' + email + ')')}`; }}>
            <input name="name" required placeholder="Your name" className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-purple-500" />
            <input name="email" type="email" required placeholder="Your email" className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-purple-500" />
            <textarea name="message" required rows={4} placeholder="Tell me about your project..." className="w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-purple-500" />
            <button type="submit" className="w-full rounded-full h-12 text-base font-medium text-white" style={{ background: 'linear-gradient(90deg,#8b5cf6,#ec4899)' }}>Send message</button>
          </form>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8 max-w-xl mx-auto text-left">
            {[
              { label: 'Location', value: 'Lucknow, India', icon: '📍' },
              { label: 'Email', value: 'ayushsinghtmd@gmail.com', icon: '✉️' },
              { label: 'Phone', value: '+91 83184 65090', icon: '📞' },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl px-4 py-3.5 min-w-0" style={{ background: 'rgba(168,85,247,0.07)', border: '1px solid rgba(168,85,247,0.18)' }}>
                <div className="text-xs uppercase tracking-widest text-white/35 mb-1">{item.label}</div>
                <div className="text-sm text-white/80 font-medium leading-snug break-all">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Newsletter() {
  return (
    <section className="relative py-20 px-6">
      <div className="max-w-2xl mx-auto text-center glass-strong rounded-3xl p-10">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gradient mb-3">Stay in the loop</h2>
        <p className="text-white/60 text-sm mb-6">Occasional notes on web, business and shipping. No spam.</p>
        <form className="flex flex-col sm:flex-row gap-3" onSubmit={(e) => { e.preventDefault(); const d = new FormData(e.currentTarget); const email = d.get('email'); window.location.href = `mailto:ayushsinghtmd@gmail.com?subject=Newsletter signup&body=${encodeURIComponent(email)}`; }}>
          <input name="email" type="email" required placeholder="you@email.com" className="flex-1 rounded-full bg-white/5 border border-white/10 px-5 py-3 text-sm text-white placeholder-white/40 focus:outline-none focus:border-purple-500" />
          <button type="submit" className="rounded-full h-12 px-6 text-base font-medium text-white" style={{ background: 'linear-gradient(90deg,#8b5cf6,#ec4899)' }}>Subscribe</button>
        </form>
      </div>
    </section>
  )
}

const App = () => {
  return (
    <main className="relative w-full">
      <Scene3D />
      <div className="relative z-10">
        <Nav />
        <Hero />
        <Stats />
        <PortalDivider label="Entering Services" />
        <Services />
        <PortalDivider label="About" />
        <About />
        <PortalDivider label="How I work" />
        <Process />
        <TechStack />
        <PortalDivider label="Traveling the Tunnel" />
        <Projects />
        <PortalDivider label="Through the Portal" />
        <Journey />
        <PortalDivider label="Testimonials" />
        <Testimonials />
        <PortalDivider label="Final Approach" />
        <Pricing />
        <PortalDivider label="Questions & Answers" />
        <Faq />
        <PortalDivider label="Writing" />
        <Articles />
        <PortalDivider label="Let's Connect" />
        <ContactForm />
        <Newsletter />
        <Footer />
      </div>
    </main>
  )
}

export default App