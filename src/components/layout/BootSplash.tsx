import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/** Premium first-paint loading animation. */
export function BootSplash({ show }: {show: boolean;}) {
  return (
    <AnimatePresence>
      {show &&
      <motion.div
        exit={{ opacity: 0, filter: 'blur(18px)', scale: 1.03 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[500] flex flex-col items-center justify-center bg-frost-50">
        
          <motion.div
          initial={{ opacity: 0, scale: 0.86, filter: 'blur(14px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex h-24 w-24 items-center justify-center">
          
            <motion.span
            className="absolute inset-0 rounded-[28px] bg-gradient-to-br from-electric via-grape to-aqua opacity-30 blur-2xl"
            animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.55, 0.3] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }} />
          
            <span className="relative flex h-20 w-20 items-center justify-center rounded-[26px] bg-ink text-white shadow-lift">
              <span className="font-display text-3xl font-semibold tracking-[-0.04em]">A</span>
            </span>
          </motion.div>
          <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="mt-7 font-display text-sm font-medium tracking-[0.24em] text-ink-muted">
          
            AUREA
          </motion.p>
          <div className="mt-5 h-[3px] w-40 overflow-hidden rounded-full bg-black/10">
            <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full rounded-full bg-gradient-to-r from-electric to-grape" />
          
          </div>
        </motion.div>
      }
    </AnimatePresence>);

}