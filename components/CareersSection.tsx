'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Briefcase,
  GraduationCap,
  Users,
  CheckCircle2,
  Code2,
  Workflow,
  Sparkles,
  BookOpen,
  Send,
  ChevronRight,
  Search,
  Cpu
} from 'lucide-react';
import HorizontalMarquee from '@/components/HorizontalMarquee';
import HeroVisual from '@/components/HeroVisual';
import ScrollReveal from '@/components/ScrollReveal';
import SwipeLabel from '@/components/SwipeLabel';

const whyAcutixPoints = [
  {
    title: 'Practical Experience',
    description:
      'Project-based tasks and practical software development, depending on your role.',
    icon: Code2,
  },
  {
    title: 'Collaborative Environment',
    description:
      'Share ideas, work with team mates, and approach technical challenges systematically.',
    icon: Users,
  },
  {
    title: 'Continuous Learning',
    description:
      'Build technical knowledge, problem solving, communication, and professional skills.',
    icon: BookOpen,
  },
  {
    title: 'Real-World Perspective',
    description:
      'See how requirements, development, testing, and delivery work in actual projects.',
    icon: Workflow,
  },
];

const opportunities = [
  {
    title: 'Full-Time Positions',
    description:
      'Software development and other technical operations positions become available.',
    icon: Briefcase,
    badge: 'Engineering Roles',
    image: '/Home/hero.jpg',
  },
  {
    title: 'Internship Opportunities',
    description:
      'Internships that match your technical skills, interests, and learning goals.',
    icon: GraduationCap,
    badge: 'Student Cohorts',
    image: '/04.jpg',
  },
  {
    title: 'Academic Collaboration',
    description:
      'Students and institutions can discuss technical projects, workshops, and industry-academia initiatives.',
    icon: Sparkles,
    badge: 'MoU & Labs',
    image: '/05.jpg',
  },
];

const galleryImages = [
  { src: '/Programs/gallery_01.jpg', alt: 'Acutix team moment' },
  { src: '/Programs/gallery_02.jpg', alt: 'Acutix team collaboration' },
  { src: '/Programs/gallery_03.jpg', alt: 'Acutix team working together' },
  { src: '/Programs/gallery_04.jpg', alt: 'Acutix team learning session' },
  { src: '/Programs/gallery_05.jpg', alt: 'Acutix team event' },
  { src: '/Programs/gallery_06.jpg', alt: 'Acutix team and students' },
  { src: '/Programs/gallery_07.jpg', alt: 'Acutix collaborative project' },
  { src: '/Programs/gallery_08.jpg', alt: 'Acutix team gathering' },
  { src: '/Partnership/hackathon_jit.jpg', alt: 'Acutix at the Jeppiaar Institute of Technology hackathon' },
  { src: '/Partnership/seminar_jit.jpg', alt: 'Acutix seminar at Jeppiaar Institute of Technology' },
  { src: '/Partnership/mou_jit.png', alt: 'Acutix and Jeppiaar Institute of Technology memorandum of understanding', contain: true },
  { src: '/Partnership/mou_saec.png', alt: 'Acutix and SA Engineering College memorandum of understanding', contain: true },
  { src: '/Partnership/mou_srmv.jpg', alt: 'Acutix and SRM Valliammai Engineering College memorandum of understanding', contain: true },
  { src: '/Partnership/logo_jit.png', alt: 'Jeppiaar Institute of Technology partner logo', contain: true },
  { src: '/Partnership/logo_saec.png', alt: 'SA Engineering College partner logo', contain: true },
  { src: '/Partnership/logo_srmv.png', alt: 'SRM Valliammai Engineering College partner logo', contain: true },
  { src: '/Partnership/logo_vistas.png', alt: 'Vels Institute of Science, Technology and Advanced Studies partner logo', contain: true },
];

const candidateQualities = [
  {
    title: 'Curiosity & Learning',
    desc: 'Curiosity and a genuine willingness to learn modern technologies.',
    icon: Sparkles
  },
  {
    title: 'Problem-Solving',
    desc: 'Logical thinking, analytical design, and systematic debugging.',
    icon: Cpu
  },
  {
    title: 'Clear Communication',
    desc: 'Open teamwork, constructive pull-request reviews, and syncs.',
    icon: Users
  },
  {
    title: 'Attention to Detail',
    desc: 'Responsibility, consistency, code quality, and testing discipline.',
    icon: CheckCircle2
  },
  {
    title: 'Software Passion',
    desc: 'An authentic interest in building and improving production software.',
    icon: Code2
  }
];

const applicationSteps = [
  {
    step: '01',
    title: 'Explore',
    description: 'Review available roles, internships, and their requirements.',
    icon: Search
  },
  {
    step: '02',
    title: 'Apply',
    description: 'Submit your rÃ©sumÃ© and the information the listing requests.',
    icon: Send
  },
  {
    step: '03',
    title: 'Review',
    description: 'Our team evaluates applications against the role requirements.',
    icon: CheckCircle2
  },
  {
    step: '04',
    title: 'Connect',
    description: 'Suitable candidates may be contacted about next steps.',
    icon: Users
  },
];

export default function CareersSection() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      
      {/* 1. Dark Blue Hero Section (#0A1230) */}
      <section className="relative bg-[#0A1230] pt-32 pb-20 px-6 text-white border-b border-[#152352]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#FF7A1A] mb-3">
                CAREERS &amp; INTERNSHIPS
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white max-w-3xl leading-tight">
                Build Your Future with Acutix
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                Work on real-world technology, develop practical skills, and collaborate with people passionate about building useful software. We value curiosity, continuous learning, teamwork, and turning ideas into working solutions.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('opportunities');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#FF7A1A] hover:bg-[#FF7A1A] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:scale-[1.02]"
                >
                  <SwipeLabel text="EXPLORE OPPORTUNITIES" />
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  href="/contact#enquiry-form"
                  className="inline-flex items-center rounded-lg border border-[#18295E] bg-[#101D48]/50 hover:bg-[#152352] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-500 hover:scale-[1.02]"
                >
                  <SwipeLabel text="CONTACT US" />
                </Link>
              </div>
            </div>
            <HeroVisual variant="programs" />
          </div>
        </div>
      </section>

      {/* 2. Learn by Building. Grow by Doing. (Light Background) */}
      <section className="py-20 px-6 bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto max-w-7xl">
          {/* Top Row: Two-column layout matching design template */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pb-12 border-b border-slate-200">
            {/* Left Column: Eyebrow + Main Heading */}
            <div className="lg:col-span-7 lg:sticky lg:top-28 text-left">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF7A1A] mb-3">
                WHY CHOOSE ACUTIX
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Learn by Building.<br />Grow by Doing.
              </h2>
            </div>

            {/* Right Column: Paragraph + Action Link */}
            <div className="lg:col-span-5 text-left flex flex-col justify-between h-full pt-1">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Production-grade development, hands-on technical tasks, and collaborative team growth. Work on real-world technology, develop practical skills, and collaborate with engineering leads.
              </p>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('opportunities');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="anim-link group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF7A1A] transition-colors duration-500"
                >
                  <span>EXPLORE OPPORTUNITIES</span>
                  <ArrowRight className="arrow-icon h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Row: Horizontal strip of 4 items with vertical dividers (No Boxes!) */}
          <div className="pt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-slate-200">
            {whyAcutixPoints.map((point, idx) => {
              const PointIcon = point.icon;
              return (
                <ScrollReveal key={idx} direction="up" delay={idx * 0.08}><div
                  className={`flex flex-col items-start lg:px-6 text-left ${idx === 0 ? 'lg:pl-0' : ''} ${idx === whyAcutixPoints.length - 1 ? 'lg:pr-0' : ''}`}
                >
                  <div className="flex items-center gap-2.5 mb-3">
                    <PointIcon className="h-6 w-6 text-[#FF7A1A] flex-shrink-0" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 leading-snug">
                    {point.title}
                  </h4>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    {point.description}
                  </p>
                </div></ScrollReveal>
              );
            })}
          </div>

          {/* Life at Acutix Gallery */}
          <div className="mt-14 pt-10 border-t border-slate-200">
            <div className="mb-6">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF7A1A] mb-1">
                LIFE AT ACUTIX
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Our Collaborative Culture &amp; Team Moments
              </h3>
            </div>
            <div className="space-y-4">
              {[galleryImages.filter((_, index) => index % 2 === 0), galleryImages.filter((_, index) => index % 2 === 1)].map((row, rowIndex) => (
                <HorizontalMarquee
                  key={rowIndex}
                  direction={rowIndex === 0 ? 'left' : 'right'}
                  duration={rowIndex === 0 ? '52s' : '58s'}
                  label={rowIndex === 0 ? 'Life at Acutix gallery, first row' : 'Life at Acutix gallery, second row'}
                >
                  {row.map((image) => (
                    <div
                      key={image.src}
                      className="group relative aspect-[4/3] w-56 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm sm:w-64"
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(max-width: 640px) 224px, 256px"
                        className={`${image.contain ? 'bg-white object-contain p-2' : 'object-cover'} transition-transform duration-500 group-hover:scale-105`}
                      />
                    </div>
                  ))}
                </HorizontalMarquee>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Find Your Opportunity (Dark Blue Background #0A1230) */}
      <section id="opportunities" className="bg-[#0A1230] py-16 px-6 text-white border-y border-[#152352]">
        <div className="container mx-auto max-w-6xl text-left">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF7A1A] mb-1">
            CAREER OPPORTUNITIES
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Find Your Opportunity
          </h2>
          <p className="mt-1 text-sm text-slate-400 max-w-2xl leading-relaxed">
            Open positions, internship programmes, and academic collaboration with our engineering team.
          </p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {opportunities.map((opp, idx) => (
              <ScrollReveal key={idx} direction={idx % 2 === 0 ? 'right' : 'left'} delay={idx * 0.08}>
                <div className="group rounded-xl border border-[#18295E] bg-[#101D48] overflow-hidden flex flex-col justify-between hover:border-[#FF7A1A]/50 transition-all duration-500">
                  <div className="relative aspect-[16/9] w-full bg-[#0A1230] overflow-hidden">
                    <Image
                      src={opp.image}
                      alt={opp.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 z-20 bg-[#0A1230]/80 backdrop-blur-xs px-2.5 py-0.5 rounded-full border border-white/20 text-[10px] font-bold uppercase tracking-wider text-[#FF7A1A]">
                      {opp.badge}
                    </div>
                    <div className="absolute inset-0 z-10 flex items-end bg-[#0A1230]/80 p-5 text-white opacity-0 backdrop-blur-xs transition-all duration-500 group-hover:opacity-100">
                      <p className="text-xs leading-relaxed text-slate-200 translate-y-2 transition-transform duration-500 group-hover:translate-y-0">
                        {opp.description}
                      </p>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-bold text-white group-hover:text-[#FF7A1A] transition-colors duration-500">{opp.title}</h3>
                    <p className="mt-2 text-xs text-slate-400 leading-relaxed md:hidden">{opp.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/contact?service=Careers%20or%20internship"
              className="inline-flex items-center gap-2 rounded-lg bg-[#FF7A1A] hover:bg-[#FF7A1A] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:scale-[1.02]"
            >
              <SwipeLabel text="ENQUIRE ABOUT OPPORTUNITIES" />
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Qualities we value in candidates (Light Background) */}
      <section className="py-20 px-6 bg-slate-50 border-b border-slate-200">
        <div className="container mx-auto max-w-7xl">
          {/* Top Row: Two-column layout matching design template */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pb-12 border-b border-slate-200">
            {/* Left Column: Eyebrow + Main Heading */}
            <div className="lg:col-span-7 text-left">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF7A1A] mb-3">
                WHAT WE LOOK FOR
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Qualities We Value in Candidates
              </h2>
            </div>

            {/* Right Column: Paragraph + Action Link */}
            <div className="lg:col-span-5 text-left flex flex-col justify-between h-full pt-1">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                We look for curious, committed learners ready to take ownership of real software challenges, communicate clearly, and build production-grade applications.
              </p>
              <div className="mt-4">
                <Link
                  href="/contact?service=Careers%20or%20internship"
                  className="anim-link group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF7A1A] transition-colors duration-500"
                >
                  <span>ENQUIRE ABOUT ROLES</span>
                  <ArrowRight className="arrow-icon h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Row: Horizontal strip of 5 qualities with vertical dividers (No Boxes!) */}
          <div className="pt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-0 lg:divide-x lg:divide-slate-200">
            {candidateQualities.map((quality, idx) => {
              const QualityIcon = quality.icon;
              return (
                <ScrollReveal key={idx} direction="up" delay={idx * 0.08}><div
                  className={`flex flex-col items-start lg:px-5 text-left ${idx === 0 ? 'lg:pl-0' : ''} ${idx === candidateQualities.length - 1 ? 'lg:pr-0' : ''}`}
                >
                  <div className="flex items-center gap-2.5 mb-3">
                    <QualityIcon className="h-6 w-6 text-[#FF7A1A] flex-shrink-0" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 leading-snug">
                    {quality.title}
                  </h4>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    {quality.desc}
                  </p>
                </div></ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. How to Apply (Dark Blue Background #0A1230) - Change C */}
      <section className="bg-[#0A1230] px-6 text-white border-y border-[#152352]">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-0 lg:h-screen lg:flex lg:flex-col lg:justify-center pt-12 lg:pt-0 text-left">
              <ScrollReveal direction="right">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#FF7A1A] mb-3">
                  OUR APPLICATION PROCESS
                </p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                  How to Apply
                </h2>
                <p className="mt-5 text-sm sm:text-base text-slate-300 leading-relaxed">
                  A transparent process designed for fairness, clarity, and constructive feedback. From reviewing open listings to code evaluations and team syncs.
                </p>
                <div className="mt-6">
                  <Link
                    href="/contact?service=Careers%20or%20internship"
                    className="anim-link group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF7A1A] hover:text-[#FFAA55] transition-colors duration-500"
                  >
                    <span>APPLY NOW</span>
                    <ArrowRight className="arrow-icon h-4 w-4" />
                  </Link>
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7 py-10 lg:py-24 space-y-6">
              {applicationSteps.map((step, idx) => {
                const StepIcon = step.icon;
                return (
                  <ScrollReveal key={step.step} direction="up" delay={idx * 0.08}>
                    <div className="group flex items-start gap-4 rounded-2xl border border-[#18295E] bg-[#101D48]/60 p-5 transition-all duration-500 hover:border-[#FF7A1A]/60 hover:bg-[#101D48]">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FF7A1A]/15 text-[#FF7A1A] transition-transform duration-500 group-hover:scale-110">
                        <StepIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono font-bold text-[#FF7A1A]">STEP {step.step}</span>
                        <h4 className="mt-0.5 text-base font-bold text-white transition-colors duration-500 group-hover:text-[#FF7A1A]">
                          {step.title}
                        </h4>
                        <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                          {step.description}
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

      {/* 6. Ready to Take the Next Step? (Light Background) */}
      <section className="py-14 px-6 bg-white border-b border-slate-200">
        <ScrollReveal direction="up">
        <div className="container mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-6 text-left">
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Ready to Take the Next Step?
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Explore current opportunities or contact our team about future openings.
            </p>
          </div>
          <Link
            href="/contact?service=Careers%20or%20internship"
            className="whitespace-nowrap rounded-lg bg-[#FF7A1A] hover:bg-[#FF7A1A] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:scale-[1.02]"
          >
            <SwipeLabel text="VIEW OPEN POSITIONS →" />
          </Link>
        </div>
        </ScrollReveal>
      </section>

    </div>
  );
}
