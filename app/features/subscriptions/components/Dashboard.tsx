'use client';

import { useCallback, useState } from 'react';
import Link from 'next/link';
import { BleedLogo } from '@/app/components/ui/BleedLogo';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import {
  FiLogOut,
  FiPlus,
  FiSettings,
  FiMenu,
  FiX,
} from 'react-icons/fi';

import type { NeedsReviewItem } from '@/app/features/needs-review/types';
import type { Subscription } from '@/app/features/subscriptions/types';
import { useNeedsReview } from '@/app/features/needs-review/hooks/useNeedsReview';
import { useSubscriptions } from '@/app/features/subscriptions/hooks/useSubscriptions';
import { Modal } from '@/app/components/ui/Modal';
import { useDialogBehavior } from '@/app/components/ui/useDialogBehavior';
import { InboxAddress } from '@/app/features/inbox/components/InboxAddress';
import { EnableNotifications } from '@/app/features/notifications/components/EnableNotifications';
import { NeedsReviewList } from '@/app/features/needs-review/components/NeedsReviewList';
import { BleedTotal } from './BleedTotal';
import { SubscriptionForm } from './SubscriptionForm';
import { SubscriptionList } from './SubscriptionList';
import { UpcomingStrip } from './UpcomingStrip';

export function Dashboard({
  initialSubscriptions,
  initialNeedsReview,
  inboxAddress,
}: {
  initialSubscriptions: Subscription[];
  initialNeedsReview: NeedsReviewItem[];
  inboxAddress: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  const [showForm, setShowForm] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const closeMobileMenu = useCallback(
    () => setMobileMenuOpen(false),
    [],
  );

  const drawerRef = useDialogBehavior<HTMLElement>(
    mobileMenuOpen,
    closeMobileMenu,
  );

  const { data: subscriptions } = useSubscriptions(initialSubscriptions);
  const { data: needsReview } = useNeedsReview(initialNeedsReview);

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.08,
      },
    },
  };

  const item = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 10,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.35,
        ease: 'easeOut' as const,
      },
    },
  };

  const openAddSubscription = () => {
    closeMobileMenu();
    setShowForm(true);
  };

  return (
    <motion.main
      variants={container}
      initial='hidden'
      animate='show'
      className='mx-auto flex w-full max-w-5xl flex-col gap-3 p-2 sm:gap-6'
    >
      {/* HEADER */}
      <motion.header
        variants={item}
        className='sticky top-0 z-30 flex w-full items-center justify-between rounded-xl px-3 py-2.5 backdrop-blur-xl'
      >
        <BleedLogo width={100} height={32} fetchPriority='high' />

        {/* DESKTOP NAVIGATION */}
        <div className='hidden items-center rounded-full border border-sage/50 bg-surface/70 p-1.5 shadow-xs backdrop-blur-md sm:flex'>
          <Link
            href='/settings'
            className='group inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium text-ink/70 transition-all hover:bg-surface hover:text-ink hover:shadow-2xs active:scale-95'
            title='Settings'
          >
            <FiSettings
              className='text-ink/60 transition-transform duration-300 group-hover:rotate-45'
              size={14}
            />
            <span>Settings</span>
          </Link>

          <form action='/auth/signout' method='post' className='inline-flex'>
            <button
              type='submit'
              className='group inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium text-ink/60 transition-all hover:bg-red-50 hover:text-red-600 active:scale-95 dark:hover:bg-red-950/40 dark:hover:text-red-400'
              title='Sign out'
            >
              <FiLogOut
                className='text-ink/50 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:text-red-600 dark:group-hover:text-red-400'
                size={14}
              />
              <span>Sign out</span>
            </button>
          </form>

          <button
            type='button'
            onClick={() => setShowForm(true)}
            className='ml-1 inline-flex items-center gap-1.5 rounded-full bg-pine px-3.5 py-1 font-mono text-xs font-semibold text-paper transition-all hover:bg-pine/90 active:scale-95'
          >
            <FiPlus size={14} />
            <span>Add</span>
          </button>
        </div>

        {/* MOBILE MENU TRIGGER */}
        <button
          type='button'
          onClick={() => setMobileMenuOpen((value) => !value)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls='dashboard-mobile-navigation'
          className='relative z-50 flex h-11 w-11 items-center justify-center rounded-full border border-sage/40 bg-surface text-ink shadow-sm transition hover:border-pine/50 hover:bg-pine/5 active:scale-95 sm:hidden'
        >
          <AnimatePresence mode='wait' initial={false}>
            <motion.span
              key={mobileMenuOpen ? 'close' : 'menu'}
              initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
              transition={{ duration: 0.15 }}
            >
              {mobileMenuOpen ? <FiX size={19} /> : <FiMenu size={19} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </motion.header>

      {/* MOBILE FLOATING NAVIGATION */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* BACKDROP */}
            <motion.div
              key='dashboard-nav-backdrop'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMobileMenu}
              className='fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px] sm:hidden'
            />

            {/* FLOATING MENU PANEL */}
            <motion.aside
              key='dashboard-mobile-navigation'
              ref={drawerRef}
              id='dashboard-mobile-navigation'
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -12, scale: 0.97 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -8, scale: 0.98 }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.22,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              role='dialog'
              aria-modal='true'
              aria-label='Dashboard navigation menu'
              tabIndex={-1}
              className='fixed left-4 right-4 top-[4.75rem] z-50 ml-auto max-w-sm overflow-hidden rounded-3xl border border-sage/30 bg-surface p-3 shadow-2xl shadow-black/15 outline-none sm:hidden'
            >
              {/* MENU HEADING */}
              <div className='flex items-center justify-between px-3 pb-3 pt-2'>
                <div>
                  <p className='font-mono text-[9px] uppercase tracking-[0.22em] text-ink/40'>
                    YOUR WORKSPACE
                  </p>
                  <p className='mt-1 text-xs font-medium text-ink'>
                    Manage your subscriptions
                  </p>
                </div>

                <button
                  type='button'
                  onClick={closeMobileMenu}
                  aria-label='Close menu'
                  className='flex h-8 w-8 items-center justify-center rounded-full text-ink/50 transition hover:bg-pine/10 hover:text-ink'
                >
                  <FiX size={17} />
                </button>
              </div>

              {/* NAVIGATION ACTIONS */}
              <nav className='space-y-1'>
                <button
                  type='button'
                  onClick={openAddSubscription}
                  className='group flex w-full items-center justify-between rounded-2xl bg-pine px-4 py-3.5 text-left text-xs font-semibold text-paper transition hover:bg-pine/90 active:scale-[0.99]'
                >
                  <span className='flex items-center gap-3'>
                    <span className='flex h-8 w-8 items-center justify-center rounded-full bg-white/15'>
                      <FiPlus size={17} />
                    </span>
                    <span>
                      <span className='block'>Add subscription</span>
                      <span className='mt-0.5 block text-[9px] font-normal text-paper/70'>
                        Track a new recurring payment
                      </span>
                    </span>
                  </span>

                  <FiPlus className='opacity-70 transition-transform group-hover:rotate-90' />
                </button>

                <Link
                  href='/settings'
                  onClick={closeMobileMenu}
                  className='group flex items-center justify-between rounded-2xl px-4 py-3.5 text-sm font-medium text-ink/80 transition hover:bg-pine/5 hover:text-pine'
                >
                  <span className='flex items-center gap-3'>
                    <span className='flex h-8 w-8 items-center justify-center rounded-full bg-pine/10 text-pine'>
                      <FiSettings size={16} />
                    </span>
                    Settings
                  </span>

                  <span className='font-mono text-[9px] text-ink/30'>
                    01
                  </span>
                </Link>
              </nav>

              {/* DIVIDER */}
              <div className='my-3 border-t border-sage/25' />

              {/* SIGN OUT */}
              <form action='/auth/signout' method='post'>
                <button
                  type='submit'
                  className='group flex w-full items-center justify-between rounded-2xl px-4 py-3 text-xs font-medium text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30'
                >
                  <span className='flex items-center gap-3'>
                    <span className='flex h-8 w-8 items-center justify-center rounded-full bg-red-500/10'>
                      <FiLogOut size={16} />
                    </span>
                    Sign out
                  </span>

                  <span className='font-mono text-[9px] text-red-500/50'>
                    EXIT
                  </span>
                </button>
              </form>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ADD SUBSCRIPTION MODAL */}
      <Modal
        open={showForm}
        onClose={() => setShowForm(false)}
        title='Add a subscription'
      >
        <SubscriptionForm onDone={() => setShowForm(false)} />
      </Modal>

      {/* NEEDS REVIEW */}
      <motion.div variants={item}>
        <NeedsReviewList items={needsReview} />
      </motion.div>

      {/* DASHBOARD LAYOUT */}
      <div className='grid gap-10 md:grid-cols-[420px_minmax(0,1fr)]'>
        {/* LEFT SIDEBAR */}
        <motion.aside
          variants={item}
          className='min-w-0 space-y-5 md:sticky md:top-24 md:self-start'
        >
          <BleedTotal subscriptions={subscriptions} />

          <UpcomingStrip
            subscriptions={subscriptions}
            onSelect={(sub) => setEditingId(sub.id)}
          />

          <InboxAddress address={inboxAddress} />

          <EnableNotifications />
        </motion.aside>

        {/* RIGHT CONTENT */}
        <motion.section variants={item} className='min-w-0'>
          <SubscriptionList
            subscriptions={subscriptions}
            editingId={editingId}
            onEditingChange={setEditingId}
          />
        </motion.section>
      </div>
    </motion.main>
  );
}

