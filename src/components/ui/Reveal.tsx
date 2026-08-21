import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/format';

type RevealKind = 'fade-up' | 'scale' | 'blur' | 'fade';

const kinds: Record<RevealKind, {hidden: Record<string, string | number>;shown: Record<string, string | number>;}> = {
  'fade-up': { hidden: { opacity: 0, y: 26 }, shown: { opacity: 1, y: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.94 }, shown: { opacity: 1, scale: 1 } },
  blur: { hidden: { opacity: 0, filter: 'blur(14px)' }, shown: { opacity: 1, filter: 'blur(0px)' } },
  fade: { hidden: { opacity: 0 }, shown: { opacity: 1 } }
};

export function Reveal({
  children,
  kind = 'fade-up',
  delay = 0,
  className,
  as = 'div'






}: {children: React.ReactNode;kind?: RevealKind;delay?: number;className?: string;as?: 'div' | 'section' | 'li' | 'header';}) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      initial={kinds[kind].hidden}
      whileInView={kinds[kind].shown}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}>
      
      {children}
    </Comp>);

}

/** Staggered container — children animate in sequence as the group scrolls into view. */
export function Stagger({
  children,
  className,
  gap = 0.07




}: {children: React.ReactNode;className?: string;gap?: number;}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '-60px' }}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: gap } } }}
      className={className}>
      
      {children}
    </motion.div>);

}

export function StaggerItem({ children, className }: {children: React.ReactNode;className?: string;}) {
  return (
    <motion.div
      variants={{ hidden: { opacity: 0, y: 24, filter: 'blur(8px)' }, shown: { opacity: 1, y: 0, filter: 'blur(0px)' } }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={cn(className)}>
      
      {children}
    </motion.div>);

}