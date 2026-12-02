import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ShieldCheck,
  Cpu,
  Cloud,
  CheckCircle2,
  Terminal,
  Code,
  Code2,
  Users,
  ChevronRight,
  Sparkles,
  Layers,
  Settings,
  GraduationCap,
  Award,
  Trophy
} from 'lucide-react';
import AcutixFAQSchema from '@/components/AcutixFAQSchema';
import AnimatedCounter from '@/components/AnimatedCounter';
import FAQAccordion from '@/components/FAQAccordion';
import ScrollReveal from '@/components/ScrollReveal';
import SwipeLabel from '@/components/SwipeLabel';

export const metadata: Metadata = {
  title: 'Digital Solutions & Industry-Academia Engineering | Acutix Soft',
  description: 'Acutix Soft builds production-grade software for growing businesses while training and deploying high-caliber developer talent through real-world SaaS engineering programs.',
  alternates: {
    canonical: '/',
  },
};

const products = [
  {
    id: 'ferticare',
    name: 'FertiCare',
    letter: 'F',
    letterBg: 'bg-emerald-500',
    category: "Fertility & Women's Health",
    audience: "Specialized fertility workflows, EMR, and clinic operations for IVF centers.",
    image: '/Products/ferticare-ascas-dashboard.png',
  },
  {
    id: 'gym-pad',
    name: 'GymPad',
    letter: 'G',
    letterBg: 'bg-orange-500',
    category: 'Smart Fitness Management',
    audience: 'Tailored fitness platform coordinating memberships, schedules, and trainer guidance.',
    image: '/Products/gympad-fitness-illustration.png',
  },
  {
    id: 'motor-consult',
    name: 'MotorConsult',
    letter: 'M',
    letterBg: 'bg-blue-600',
    category: 'Motor Insurance Workflows',
    audience: 'Organize client records, policy renewals, claims tracking, and commission analytics.',
    image: '/Products/motorconsult-development-illustration.jpg',
  },
  {
    id: 'box-care',
    name: 'BoxCare',
    letter: 'B',
    letterBg: 'bg-purple-600',
    category: 'Packaging CRM & E-Commerce',
    audience: 'Connect custom box enquiries to automated quotations, production, and delivery tracking.',
    image: '/Products/boxcare-development-illustration.jpg',
  },
  {
    id: 'clinic-cms',
    name: 'AcuCare',
    letter: 'A',
    letterBg: 'bg-teal-500',
    category: 'General Clinic Administration',
    audience: 'Client self-service, staff scheduling, electronic medical charts, and automated notices.',
    image: '/Products/clinic-cms-development-illustration.jpg',
  },
];

const faqs = [
  {
    question: 'What software development services does Acutix offer?',
    answer: 'We build custom web apps, mobile apps, SaaS products, APIs, and enterprise cloud solutions tailored to business requirements.'
  },
  {
    question: 'How does your development process operate?',
    answer: 'We employ an agile sprint methodology with continuous integration, weekly stakeholder demos, clear milestones, and complete codebase ownership.'
  },
  {
    question: 'How can a college partner with Acutix?',
    answer: 'Colleges can partner with us through MoU-backed academic labs, curriculum enrichment, live student project cohorts, and faculty enablement.'
  },
  {
    question: 'Do you offer post-launch support and maintenance?',
    answer: 'Yes, we provide comprehensive SLA-backed maintenance, server monitoring, bug fixes, performance optimization, and feature enhancements.'
  },
  {
    question: 'How do you quote project estimates?',
    answer: 'We provide transparent fixed-price or dedicated team sprint estimates based on detailed requirement discovery, architecture sizing, and milestone scoping.'
  },
  {
    question: 'What happens when a project launches?',
    answer: 'We manage production deployment, provide transition documentation, run knowledge transfer sessions, and transition into your preferred support tier.'
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* 1. Landing page hero */}
      <section className="relative isolate flex min-h-screen min-h-[100dvh] w-full items-center overflow-hidden border-b border-slate-200 bg-[#f7faff] px-4 pb-16 pt-24 text-[#0A1230] sm:px-6 sm:pb-20 sm:pt-32">
        <img
          src="/Home/futuristic-blue-hud.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full object-contain object-right-top opacity-30 md:opacity-100"
        />

        <div className="container mx-auto max-w-6xl relative z-10">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#FF7A1A] mb-3">
            BUILD / SCALE / INNOVATE / NURTURE FUTURE
          </p>
          <h1 className="max-w-[16ch] text-4xl font-extrabold leading-tight tracking-tight text-[#0A1230] sm:text-5xl lg:text-6xl">
            Digital Solutions. Engineering Excellence. Future-Ready Talent.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
            Acutix Soft builds production-grade software for growing businesses while training and deploying high-caliber developer talent through real-world SaaS engineering programs.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center gap-2 rounded-lg bg-[#FF7A1A] hover:bg-[#FF7A1A] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-500 hover:scale-[1.02]"
            >
              <SwipeLabel text="GET STARTED" />
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/collaborations"
              className="inline-flex items-center rounded-lg border border-[#0A1230] bg-[#0A1230] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all duration-500 hover:bg-[#152352]"
            >
              <SwipeLabel text="EXPLORE OUR ECOSYSTEM" />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Software Shaped Around Industry Workflows (Light Background) */}
      <section id="products" className="py-16 px-6 bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto max-w-6xl">
          <ScrollReveal direction="up">
            <div className="mb-10 text-left">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF7A1A] mb-1">
                PURPOSE-BUILT SOFTWARE
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Software Shaped Around Industry Workflows
              </h2>
              <p className="mt-1 text-sm text-slate-600 max-w-xl">
                Purpose-engineered digital products designed to eliminate operational friction and accelerate growth across critical industry verticals.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-start">
            {products.map((p, i) => (
              <ScrollReveal key={p.id} direction={i % 2 === 0 ? 'right' : 'left'} delay={i * 0.08}>
                <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col justify-between group">
                  <div className="relative aspect-[4/3] w-full bg-[#0A1230] overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Hover Overlay over blurred product image */}
                    <div className="absolute inset-0 z-10 flex flex-col justify-between bg-[#0A1230]/80 p-3.5 text-white opacity-0 backdrop-blur-xs transition-all duration-500 group-hover:opacity-100">
                      <p className="text-[11px] leading-snug text-slate-100 translate-y-2 transition-transform duration-500 group-hover:translate-y-0">
                        {p.audience}
                      </p>
                      <Link
                        href={`/products/${p.id}`}
                        className="anim-link inline-flex items-center gap-1 text-[11px] font-bold text-[#FF7A1A] self-start shrink-0"
                      >
                        <span>Explore Product</span>
                        <ChevronRight className="arrow-icon h-3 w-3" />
                      </Link>
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-[#FF7A1A] transition-colors duration-500">
                      {p.name}
                    </h3>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">
                      {p.category}
                    </p>
                    <div className="mt-3 pt-2.5 border-t border-slate-100 md:hidden">
                      <Link
                        href={`/products/${p.id}`}
                        className="anim-link inline-flex items-center gap-1 text-xs font-bold text-[#FF7A1A]"
                      >
                        <span>Explore Product</span>
                        <ChevronRight className="arrow-icon h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal direction="up" delay={0.3}>
            <div className="mt-8">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-lg bg-[#FF7A1A] hover:bg-[#FF7A1A] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-500"
              >
                <SwipeLabel text="VIEW ALL PRODUCTS" />
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. Engineering Services / Competitive Advantage & Architecture (#0A1230) */}
      <section className="bg-[#0A1230] px-6 text-white border-y border-[#152352]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Sticky Left Tab (Change C): Full-height sticky centered alongside scrolling right items */}
            <div className="lg:col-span-5 lg:sticky lg:top-0 lg:h-screen lg:flex lg:flex-col lg:justify-center pt-16 lg:pt-0 text-left">
              <ScrollReveal direction="right">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF7A1A] mb-3">
                  COMPETITIVE ADVANTAGE &amp; ARCHITECTURE
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                  Solving Complex Problems with Technology
                </h2>
                <p className="mt-5 text-sm sm:text-base text-slate-300 leading-relaxed">
                  Modern software demands robust infrastructure, lightning performance, and rock-solid security. We partner with businesses to design, build, and scale custom software solutions that drive growth and efficiency.
                </p>
                <div className="mt-6">
                  <Link
                    href="/services"
                    className="anim-link group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF7A1A] hover:text-[#FFAA55] transition-colors duration-500"
                  >
                    <span>EXPLORE SERVICES</span>
                    <ArrowRight className="arrow-icon h-4 w-4" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column: Sliding-up Engineering Capability Items */}
            <div className="lg:col-span-7 py-12 lg:py-28 space-y-8">
              {[
                {
                  icon: Code2,
                  title: 'Custom Software Development',
                  desc: 'Tailored web platforms, internal tools, and scalable business applications engineered to match your exact workflows.',
                },
                {
                  icon: Layers,
                  title: 'Enterprise Solutions',
                  desc: 'Multi-tenant architectures, role-based access control, and unified operational systems built for growing organizations.',
                },
                {
                  icon: Cloud,
                  title: 'Cloud & DevOps Engineering',
                  desc: 'Automated CI/CD pipelines, containerized deployments, and resilient cloud infrastructure with high availability.',
                },
                {
                  icon: Settings,
                  title: 'Product Engineering',
                  desc: 'End-to-end SaaS product design, rapid prototyping, and iterative engineering from MVP to market scale.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Quality Assurance & Testing',
                  desc: 'Automated test coverage, security audits, and performance benchmarking to ensure rock-solid production releases.',
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <ScrollReveal key={item.title} direction="up" delay={idx * 0.08}>
                    <div className="group flex items-start gap-4 rounded-2xl border border-[#18295E] bg-[#101D48]/60 p-6 transition-all duration-500 hover:border-[#FF7A1A]/60 hover:bg-[#101D48]">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF7A1A]/15 text-[#FF7A1A] transition-transform duration-500 group-hover:scale-110">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white transition-colors duration-500 group-hover:text-[#FF7A1A]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Building Bridges to the Future (Light Background) */}
      <section className="py-16 px-6 bg-white border-b border-slate-200">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left side: copy */}
            <div className="lg:col-span-6 text-left">
              <ScrollReveal direction="right">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF7A1A] mb-1">
                  ACADEMIC ALLIANCE &amp; INCUBATION
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  Building Bridges to the Future
                </h2>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed max-w-lg">
                  We partner with leading academic institutions to create live software laboratories, empowering students to contribute to real-world commercial software while pursuing their degrees.
                </p>
                <div className="mt-6">
                  <Link
                    href="/collaborations"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#FF7A1A] hover:bg-[#FF7A1A] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-500 hover:scale-[1.02]"
                  >
                    <SwipeLabel text="EXPLORE ALLIANCES" />
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            {/* Right side: Modern illustration box with h2.png as background and content overlaid */}
            <div className="lg:col-span-6">
              <ScrollReveal direction="left" delay={0.12}>
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#152352] shadow-xl p-6 sm:p-8 flex flex-col justify-between text-white">
                  {/* Background image h2.png */}
                  <Image
                    src="/Home/h2.png"
                    alt="Academic Alliance & Incubation"
                    fill
                    className="object-cover object-center z-0"
                  />

                  {/* Subtle soft gradient overlay so text is crisp and readable */}
                  <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#0A1230]/60 via-transparent to-[#0A1230]/20 pointer-events-none" />

                  <div className="relative z-10">
                    <span className="inline-block rounded-full bg-white/10 backdrop-blur-md px-3 py-1 text-[11px] font-semibold tracking-wider text-amber-200 border border-white/20 shadow-sm">
                      Incubation Hub
                    </span>
                    <h3 className="mt-3 text-xl sm:text-2xl font-bold leading-snug drop-shadow-md">
                      <AnimatedCounter value={1500} suffix="+ Engineers Trained in Live SaaS Sprints" />
                    </h3>
                  </div>

                  <div className="relative z-10 flex items-center justify-between text-xs text-slate-200 border-t border-white/20 pt-4 backdrop-blur-xs">
                    <span>Co-established Labs: 4 Colleges</span>
                    <span>Placement Success: 94%</span>
                  </div>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Learn. Build. Get Hired. / Student Programs (#0A1230) */}
      <section className="bg-[#0A1230] px-6 text-white border-y border-[#152352]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Sticky Left Tab (Change C): Full-height sticky centered alongside scrolling right items */}
            <div className="lg:col-span-5 lg:sticky lg:top-0 lg:h-screen lg:flex lg:flex-col lg:justify-center pt-16 lg:pt-0 text-left">
              <ScrollReveal direction="right">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF7A1A] mb-3">
                  STUDENT &amp; DEVELOPER INCUBATION
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                  Learn. Build.<br />Get Hired.
                </h2>
                <p className="mt-5 text-sm sm:text-base text-slate-300 leading-relaxed">
                  Industry-focused learning programs designed to transform students into skilled tech professionals. Bridging the gap between academic theory and production software engineering.
                </p>
                <div className="mt-6 flex items-baseline gap-4 border-t border-[#18295E] pt-5">
                  <p className="text-4xl sm:text-5xl font-extrabold text-[#FF7A1A] tracking-tight">
                    <AnimatedCounter value={5000} suffix="+" />
                  </p>
                  <p className="text-sm font-semibold text-slate-200">
                    Students Trained
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    href="/careers"
                    className="anim-link group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF7A1A] hover:text-[#FFAA55] transition-colors duration-500"
                  >
                    <span>VIEW PROGRAMS</span>
                    <ArrowRight className="arrow-icon h-4 w-4" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column: Sliding-up 4 Student Program Pillars */}
            <div className="lg:col-span-7 py-12 lg:py-28 grid grid-cols-1 gap-8">
              {[
                {
                  icon: GraduationCap,
                  title: 'Internships & Training',
                  desc: 'Hands-on cohorts working alongside senior engineers on live production codebases and sprints.',
                },
                {
                  icon: Award,
                  title: 'Certification Programs',
                  desc: 'Structured industry-recognized credentials validating practical full-stack and cloud skills.',
                },
                {
                  icon: Code2,
                  title: 'Live Projects & Hackathons',
                  desc: 'Collaborative product sprints and campus hackathons solving real industry engineering problems.',
                },
                {
                  icon: Trophy,
                  title: 'Placement Assistance',
                  desc: 'Mock interviews, portfolio reviews, and direct recruitment pathways into engineering teams.',
                },
              ].map((prog, idx) => {
                const Icon = prog.icon;
                return (
                  <ScrollReveal key={prog.title} direction="up" delay={idx * 0.08}>
                    <div className="group h-full rounded-2xl border border-[#18295E] bg-[#101D48]/60 p-6 transition-all duration-500 hover:border-[#FF7A1A]/60 hover:bg-[#101D48]">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF7A1A]/15 text-[#FF7A1A] transition-transform duration-500 group-hover:scale-110">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="mt-4 text-base font-bold text-white transition-colors duration-500 group-hover:text-[#FF7A1A]">
                        {prog.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                        {prog.desc}
                      </p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Frequently Asked Questions (Light Background) */}
      <FAQAccordion
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        description="Find answers to common questions about our services, products, and academic partnerships."
        items={faqs}
      />

      <AcutixFAQSchema />
    </div>
  );
}
