'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import {
  FiArrowUpRight,
  FiBell,
  FiCheck,
  FiChevronDown,
  FiCopy,
  FiMail,
  FiMenu,
  FiTrendingUp,
  FiX,
  FiZap,
} from 'react-icons/fi';

import { BleedLogo } from '@/app/components/ui/BleedLogo';
import heroPhone from '@/public/hero-phone.png';
import addModalPhone from '@/public/add-modal-phone.png';
import fullDashboard from '@/public/full-dashboard.png';

interface LandingPageProps {
  isAuthenticated: boolean;
}

const INBOX_ADDRESS = 'you@bleed-demo.resend.app';

const reveal: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11, delayChildren: 0.05 } },
};

const steps = [
  {
    number: '01',
    eyebrow: 'FORWARD',
    title: 'Use the email you have.',
    description:
      'Forward a billing receipt to your private Bleed inbox, or add a subscription with a quick note.',
  },
  {
    number: '02',
    eyebrow: 'ORGANIZE',
    title: 'Details fall into place.',
    description:
      'Bleed identifies the service, amount, currency and renewal date, then keeps everything together.',
  },
  {
    number: '03',
    eyebrow: 'DECIDE',
    title: 'Choose what stays.',
    description:
      'Get a nudge before the next charge, review the details and decide whether it is worth keeping.',
  },
];

const features = [
  {
    icon: FiMail,
    title: 'Automatic logging',
    description:
      'Use your existing billing emails. No spreadsheet to maintain.',
  },
  {
    icon: FiTrendingUp,
    title: 'A clearer money view',
    description: 'See recurring spend and renewal activity without the noise.',
  },
  {
    icon: FiBell,
    title: 'Renewal reminders',
    description: 'Know what is coming up before another charge lands.',
  },
  {
    icon: FiZap,
    title: 'Less admin',
    description: 'Your next billing cycle stays up to date as renewals happen.',
  },
];

const faqs = [
  {
    question: 'How does Bleed track my subscriptions?',
    answer:
      'Forward a subscription receipt or billing email to your private Bleed inbox. Bleed extracts the useful billing details and adds them to your overview. You can also enter a subscription manually.',
  },
  {
    question: 'Do I need to connect my bank account?',
    answer:
      'No. Bleed is designed around the receipts and confirmation emails you already receive. You stay in control of what you forward.',
  },
  {
    question: 'Can Bleed track different currencies?',
    answer:
      'Yes. Subscriptions are shown in their original currencies so that each total remains meaningful.',
  },
  {
    question: 'What happens when an email is unclear?',
    answer:
      'It stays in a review queue with the original details available, so you can check it rather than silently losing the information.',
  },
];

const navigation = [
  ['How it works', '#how-it-works', '01'],
  ['Features', '#features', '02'],
  ['FAQ', '#faq', '03'],
];

export default function BleedLandingPage({
  isAuthenticated,
}: LandingPageProps): React.JSX.Element {
  const [copied, setCopied] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const ctaHref = isAuthenticated ? '/dashboard' : '/login';
  const ctaLabel = isAuthenticated ? 'Open dashboard' : 'Get started';

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const copyInbox = async () => {
    try {
      await navigator.clipboard.writeText(INBOX_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className='min-h-screen overflow-hidden bg-paper font-sans text-ink selection:bg-pine/20 selection:text-ink'>
      {/* HERO */}
      <section className='relative isolate border-b border-sage/30 bg-paper'>
        <div className='pointer-events-none absolute inset-0 -z-10 overflow-hidden'>
          <div className='absolute -right-40 -top-60 h-168 w-2xl rounded-full bg-pine/5 blur-3xl' />
          <div className='absolute left-[38%] top-24 h-80 w-80 rounded-full border border-sage/15' />
          <div className='absolute left-[42%] top-16 h-104 w-104 rounded-full border border-sage/10' />
        </div>

        <header className='relative z-30 mx-auto flex h-19 max-w-330 items-center justify-between px-5 sm:px-8 lg:px-12'>
          <a
            href='#'
            aria-label='Bleed home'
            className='inline-flex items-center'
          >
            <BleedLogo width={96} fetchPriority='high' />
          </a>

          <nav className='hidden items-center gap-9 text-[12px] font-medium text-ink/60 md:flex'>
            <a className='transition hover:text-pine' href='#how-it-works'>
              How it works
            </a>
            <a className='transition hover:text-pine' href='#features'>
              Features
            </a>
            <a className='transition hover:text-pine' href='#faq'>
              FAQ
            </a>
          </nav>

          <div className='hidden items-center gap-5 md:flex'>
            {!isAuthenticated && (
              <a
                href='/login'
                className='text-xs font-medium text-ink/70 transition hover:text-pine'
              >
                Log in
              </a>
            )}

            <a
              href={ctaHref}
              className='rounded-full bg-pine px-5 py-2.5 text-[11px] font-semibold text-paper transition hover:-translate-y-0.5 hover:bg-pine/85'
            >
              {ctaLabel}
              <FiArrowUpRight className='ml-1 inline h-3.5 w-3.5' />
            </a>
          </div>

          <button
            type='button'
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls='mobile-navigation'
            onClick={() => setMenuOpen((value) => !value)}
            className='relative z-50 flex h-11 w-11 items-center justify-center rounded-full border border-sage/40 bg-surface text-ink shadow-sm transition hover:border-pine/50 hover:bg-pine/5 md:hidden'
          >
            <AnimatePresence mode='wait' initial={false}>
              <motion.span
                key={menuOpen ? 'close' : 'menu'}
                initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                transition={{ duration: 0.15 }}
              >
                {menuOpen ? <FiX size={19} /> : <FiMenu size={19} />}
              </motion.span>
            </AnimatePresence>
          </button>

          {/* MOBILE NAVIGATION */}
          <AnimatePresence>
            {menuOpen && (
              <>
                <motion.div
                  key='nav-backdrop'
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={closeMenu}
                  className='fixed inset-0 z-30 bg-black/30 backdrop-blur-[2px] md:hidden'
                />

                <motion.div
                  key='mobile-navigation'
                  id='mobile-navigation'
                  initial={{ opacity: 0, y: -12, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{
                    duration: 0.22,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className='absolute left-4 right-4 top-[calc(100%-0.5rem)] z-40 overflow-hidden rounded-3xl border border-sage/30 bg-surface p-3 shadow-2xl shadow-black/10 md:hidden'
                >
                  <div className='px-3 pb-3 pt-2'>
                    <p className='font-mono text-[9px] uppercase tracking-[0.22em] text-ink/40'>
                      EXPLORE BLEED
                    </p>
                  </div>

                  <nav className='space-y-1'>
                    {navigation.map(([label, href, number]) => (
                      <a
                        key={href}
                        href={href}
                        onClick={closeMenu}
                        className='group flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm font-medium text-ink/80 transition hover:bg-pine/5 hover:text-pine'
                      >
                        {label}
                        <span className='font-mono text-[9px] text-ink/30'>
                          {number}
                        </span>
                      </a>
                    ))}
                  </nav>

                  <div className='my-3 border-t border-sage/20' />

                  <div className='grid grid-cols-2 gap-2'>
                    {!isAuthenticated && (
                      <a
                        href='/login'
                        onClick={closeMenu}
                        className='flex items-center justify-center rounded-full border border-sage/40 px-4 py-3 text-xs font-semibold text-ink transition hover:bg-pine/5'
                      >
                        Log in
                      </a>
                    )}

                    <a
                      href={ctaHref}
                      onClick={closeMenu}
                      className={`flex items-center justify-center gap-2 rounded-full bg-pine px-4 py-3 text-xs font-semibold text-paper transition hover:bg-pine/90 ${
                        isAuthenticated ? 'col-span-2' : ''
                      }`}
                    >
                      {ctaLabel}
                      <FiArrowUpRight />
                    </a>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </header>

        {/* HERO CONTENT */}
        <div className='mx-auto grid max-w-330 items-center gap-12 px-5 pb-20 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8 lg:px-12 lg:pb-28 lg:pt-14'>
          <motion.div
            initial='hidden'
            animate='visible'
            variants={stagger}
            className='relative z-10 max-w-152.5'
          >
            <motion.p
              variants={reveal}
              className='mb-7 font-mono text-[9px] uppercase tracking-[0.28em] text-pine'
            >
              YOUR SUBSCRIPTIONS, IN CLEARER FOCUS
            </motion.p>

            <motion.h1
              variants={reveal}
              className='max-w-155 text-[clamp(3.25rem,6.1vw,5.7rem)] font-medium leading-[0.99] tracking-[-0.065em] text-ink'
            >
              Track and manage your subscriptions.
            </motion.h1>

            <motion.p
              variants={reveal}
              className='mt-7 max-w-107.5 text-[15px] leading-7 text-ink/65 sm:text-base'
            >
              Know what&apos;s renewing and what it costs, before it takes
              another bite from your month.
            </motion.p>

            <motion.div
              variants={reveal}
              className='mt-8 flex flex-wrap items-center gap-5'
            >
              <a
                href={ctaHref}
                className='group inline-flex items-center gap-3 rounded-full bg-pine px-6 py-3.5 text-[11px] font-semibold text-paper transition hover:-translate-y-0.5 hover:bg-pine/85'
              >
                {isAuthenticated ? 'Open dashboard' : 'Start tracking'}
                <FiArrowUpRight className='h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5' />
              </a>

              <a
                href='#how-it-works'
                className='text-[11px] font-medium text-ink/65 transition hover:text-pine'
              >
                Take the tour
              </a>
            </motion.div>
          </motion.div>

          {/* HERO IMAGE */}
          <motion.div
            initial={{ opacity: 0, y: 28, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className='relative mx-auto w-full max-w-140 lg:mr-0'
          >
            <div className='absolute -inset-5 rounded-[3rem] bg-pine/5 blur-2xl' />
            <div className='absolute -left-5 top-[28%] h-2 w-2 rounded-full bg-pine/50' />

            <div className='relative mx-auto w-[min(78%,360px)] rotate-[5deg] rounded-[2.6rem] p-2 sm:w-[min(45%,380px)]'>
              <div className='overflow-hidden rounded-[2.1rem]'>
                <Image
                  src={heroPhone}
                  alt='Bleed subscription overview on a mobile phone'
                  priority
                  className='h-auto w-full'
                  sizes='(max-width: 768px) 75vw, 380px'
                />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.5 }}
              className='absolute -bottom-5 left-0 z-10 flex items-center gap-3 rounded-2xl border border-sage/30 bg-surface px-4 py-3 text-ink shadow-2xl sm:-left-2 sm:bottom-5'
            >
              <span className='flex h-8 w-8 items-center justify-center rounded-full bg-pine/10 text-pine'>
                <FiBell className='h-4 w-4' />
              </span>

              <span>
                <span className='block text-[10px] font-semibold'>
                  A heads-up, not a surprise.
                </span>
                <span className='mt-0.5 block text-[9px] text-ink/55'>
                  Your next renewal is in 2 days.
                </span>
              </span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id='how-it-works'
        className='scroll-mt-20 bg-paper px-5 py-24 sm:px-8 lg:px-12 lg:py-28'
      >
        <div className='mx-auto max-w-305'>
          <motion.div
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className='mx-auto mb-12 max-w-2xl text-center'
          >
            <motion.p
              variants={reveal}
              className='mb-4 font-mono text-[9px] uppercase tracking-[0.25em] text-pine'
            >
              A SIMPLE ROUTINE, REPEATED FOR YOU
            </motion.p>

            <motion.h2
              variants={reveal}
              className='text-3xl font-medium tracking-[-0.045em] text-ink sm:text-4xl'
            >
              Your inbox already has the details.
            </motion.h2>

            <motion.p
              variants={reveal}
              className='mx-auto mt-4 max-w-lg text-sm leading-6 text-ink/60'
            >
              Forward a billing email, then let Bleed keep the next cycle in
              view.
            </motion.p>
          </motion.div>

          <motion.div
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true, amount: 0.15 }}
            variants={stagger}
            className='grid gap-4 md:grid-cols-3'
          >
            {steps.map((step) => (
              <motion.article
                key={step.number}
                variants={reveal}
                whileHover={{ y: -4 }}
                className='min-h-47.5 rounded-2xl border border-sage/30 bg-surface p-6 transition-colors hover:border-pine/40 hover:bg-pine/5 sm:p-7'
              >
                <p className='font-mono text-[9px] tracking-[0.18em] text-pine'>
                  {step.number} / {step.eyebrow}
                </p>

                <h3 className='mt-7 text-lg font-medium tracking-tight text-ink'>
                  {step.title}
                </h3>

                <p className='mt-2 max-w-75 text-xs leading-5 text-ink/60'>
                  {step.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PRODUCT / DASHBOARD */}
      <section
        id='features'
        className='scroll-mt-20 bg-paper px-4 pb-8 sm:px-8 lg:px-12'
      >
        <div className='mx-auto max-w-330 rounded-4xl border border-sage/30 bg-surface px-5 py-12 sm:px-9 sm:py-16 lg:px-12 lg:py-20'>
          <div className='mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end'>
            <div>
              <p className='mb-4 font-mono text-[9px] uppercase tracking-[0.25em] text-pine'>
                A CLEAR VIEW OF RECURRING SPEND
              </p>

              <h2 className='max-w-xl text-3xl font-medium tracking-[-0.045em] text-ink sm:text-4xl'>
                Totals that stay honest.
              </h2>

              <p className='mt-3 max-w-lg text-sm leading-6 text-ink/60'>
                Each currency gets its own view, so the sum stays meaningful.
              </p>
            </div>

            <span className='w-fit rounded-full border border-sage/40 px-3 py-2 font-mono text-[8px] uppercase tracking-[0.16em] text-ink/55'>
              BLEED / OVERVIEW
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className='overflow-hidden rounded-2xl border border-sage/30 bg-paper p-2 sm:p-3'
          >
            <Image
              src={fullDashboard}
              alt='Bleed dashboard showing recurring subscription spending'
              className='h-auto w-full rounded-xl'
              sizes='(max-width: 768px) 100vw, 1200px'
            />
          </motion.div>

          <div className='mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4'>
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className='rounded-xl border border-sage/25 bg-paper p-4'
                >
                  <span className='mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-pine/10 text-pine'>
                    <Icon className='h-4 w-4' />
                  </span>

                  <h3 className='text-xs font-semibold text-ink'>
                    {feature.title}
                  </h3>

                  <p className='mt-1.5 text-[10px] leading-5 text-ink/60'>
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>

          <div className='mt-6 flex flex-col gap-3 border-t border-sage/30 pt-5 sm:flex-row sm:items-center sm:justify-between'>
            <p className='text-xs text-ink/60'>
              Unclear receipt? It waits in your review queue, with the original
              details attached.
            </p>

            <span className='font-mono text-[8px] uppercase tracking-[0.15em] text-pine'>
              REVIEW · CONFIRM · DISMISS
            </span>
          </div>
        </div>
      </section>

      {/* QUICK ADD FEATURE */}
      <section className='bg-paper px-5 py-24 sm:px-8 lg:px-12 lg:py-32'>
        <div className='mx-auto grid max-w-280 items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20'>
          <motion.div
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true, amount: 0.25 }}
            variants={stagger}
          >
            <motion.p
              variants={reveal}
              className='mb-4 font-mono text-[9px] uppercase tracking-[0.25em] text-pine'
            >
              BUILT AROUND YOUR REAL LIFE
            </motion.p>

            <motion.h2
              variants={reveal}
              className='max-w-lg text-3xl font-medium leading-[1.1] tracking-[-0.045em] text-ink sm:text-4xl'
            >
              A quick note is enough to get started.
            </motion.h2>

            <motion.p
              variants={reveal}
              className='mt-5 max-w-md text-sm leading-7 text-ink/60'
            >
              No endless forms. Forward a receipt or type what you know. Bleed
              helps turn those small fragments into a useful picture of your
              recurring costs.
            </motion.p>

            <motion.ul variants={stagger} className='mt-7 space-y-3'>
              {[
                'Recognizes billing amounts and currencies',
                'Keeps renewal dates and billing cycles together',
                'Leaves unclear details ready for your review',
              ].map((item) => (
                <motion.li
                  variants={reveal}
                  key={item}
                  className='flex items-center gap-3 text-xs text-ink/75'
                >
                  <span className='flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-pine/10 text-pine'>
                    <FiCheck className='h-3 w-3' />
                  </span>
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className='relative mx-auto w-full max-w-140'
          >
            <div className='absolute -inset-8 rounded-full bg-pine/5 blur-3xl' />

            <div className='relative mx-auto w-[min(78%,360px)] rounded-[2.6rem] p-2 sm:w-[min(45%,380px)]'>
              <div className='overflow-hidden rounded-[2.1rem]'>
                <Image
                  src={addModalPhone}
                  alt='Bleed quick add subscription screen'
                  className='h-auto w-full'
                  sizes='(max-width: 768px) 75vw, 380px'
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INBOX */}
      <section className='bg-paper px-5 pb-24 sm:px-8 lg:px-12'>
        <div className='mx-auto max-w-280 overflow-hidden rounded-[1.75rem] border border-sage/30 bg-surface p-6 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:p-12'>
          <div className='max-w-xl'>
            <p className='mb-3 font-mono text-[9px] uppercase tracking-[0.22em] text-pine'>
              YOUR PRIVATE BLEED INBOX
            </p>

            <h2 className='text-2xl font-medium tracking-[-0.04em] text-ink sm:text-3xl'>
              Your receipts. One calmer place.
            </h2>

            <p className='mt-3 text-xs leading-6 text-ink/60'>
              Every account gets its own private forwarding address. Send a
              receipt there and keep the next renewal in view.
            </p>
          </div>

          <div className='mt-7 w-full max-w-md rounded-2xl border border-sage/30 bg-paper p-3 lg:mt-0'>
            <p className='px-2 pb-2 font-mono text-[8px] uppercase tracking-[0.16em] text-ink/50'>
              EXAMPLE FORWARDING ADDRESS
            </p>

            <div className='flex items-center justify-between gap-3 rounded-xl border border-sage/20 bg-pine/5 px-3 py-3 text-ink sm:px-4'>
              <code className='truncate text-[11px] sm:text-xs'>
                {INBOX_ADDRESS}
              </code>

              <button
                type='button'
                onClick={copyInbox}
                className='inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-pine px-3 py-2 text-[10px] font-semibold text-paper transition hover:bg-pine/85'
              >
                {copied ? (
                  <FiCheck className='h-3.5 w-3.5' />
                ) : (
                  <FiCopy className='h-3.5 w-3.5' />
                )}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            <p className='px-2 pt-2 text-[9px] leading-4 text-ink/50'>
              Demo address shown. Your account has its own private address.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id='faq'
        className='scroll-mt-20 border-t border-sage/30 bg-paper px-5 py-24 sm:px-8 lg:px-12'
      >
        <div className='mx-auto grid max-w-280 gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20'>
          <div>
            <p className='mb-4 font-mono text-[9px] uppercase tracking-[0.25em] text-pine'>
              GOOD TO KNOW
            </p>

            <h2 className='text-3xl font-medium tracking-[-0.045em] text-ink sm:text-4xl'>
              A few things you might be wondering.
            </h2>

            <p className='mt-4 max-w-sm text-sm leading-6 text-ink/60'>
              A little more clarity before you hand over your inbox routine.
            </p>
          </div>

          <div className='border-t border-sage/30'>
            {faqs.map((faq, index) => (
              <div key={faq.question} className='border-b border-sage/30'>
                <button
                  type='button'
                  aria-expanded={openFaq === index}
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className='flex w-full items-center justify-between gap-5 py-5 text-left'
                >
                  <span className='text-sm font-medium text-ink'>
                    {faq.question}
                  </span>

                  <FiChevronDown
                    className={`h-4 w-4 shrink-0 text-pine transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openFaq === index && (
                  <p className='max-w-2xl pb-5 pr-8 text-xs leading-6 text-ink/60'>
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className='bg-paper px-4 py-8 sm:px-8 lg:px-12'>
        <div className='relative mx-auto max-w-330 overflow-hidden rounded-[1.8rem] bg-pine px-6 py-16 text-center text-paper sm:px-10 sm:py-20'>
          <div className='pointer-events-none absolute -right-20 -top-36 h-104 w-104 rounded-full border border-white/10' />
          <div className='pointer-events-none absolute -right-8 -top-24 h-88 w-88 rounded-full bg-white/5' />

          <div className='relative mx-auto max-w-2xl'>
            <p className='mb-4 font-mono text-[9px] uppercase tracking-[0.24em] text-paper/65'>
              LET THE NEXT CHARGE BE YOUR DECISION
            </p>

            <h2 className='text-3xl font-medium tracking-tighter sm:text-5xl'>
              Start with the receipts you already have.
            </h2>

            <p className='mx-auto mt-4 max-w-md text-xs leading-6 text-paper/70'>
              Get your personal inbox and let Bleed take it from there.
            </p>

            <a
              href={ctaHref}
              className='mt-7 inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3.5 text-[11px] font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-paper/90'
            >
              {ctaLabel}
              <FiArrowUpRight className='h-4 w-4' />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className='mx-auto max-w-330 bg-paper px-5 pb-8 pt-12 sm:px-8 lg:px-12'>
        <div className='flex flex-col gap-7 border-b border-sage/30 pb-7 sm:flex-row sm:items-center sm:justify-between'>
          <a
            href='#'
            aria-label='Bleed home'
            className='inline-flex w-fit items-center opacity-90'
          >
            <BleedLogo width={88} />
          </a>

          <nav className='flex flex-wrap gap-x-7 gap-y-3 text-[10px] text-ink/55'>
            <a href='#how-it-works' className='transition hover:text-pine'>
              How it works
            </a>
            <a href='#features' className='transition hover:text-pine'>
              Features
            </a>
            <a href='#faq' className='transition hover:text-pine'>
              FAQ
            </a>
            <a href='/privacy' className='transition hover:text-pine'>
              Privacy
            </a>
            <a href='/terms' className='transition hover:text-pine'>
              Terms
            </a>
          </nav>
        </div>

        <div className='flex flex-col gap-2 pt-5 text-[9px] text-ink/45 sm:flex-row sm:items-center sm:justify-between'>
          <p>© {new Date().getFullYear()} Bleed. All rights reserved.</p>
          <p>Less subscription noise. More room to choose.</p>
        </div>
      </footer>
    </main>
  );
}
