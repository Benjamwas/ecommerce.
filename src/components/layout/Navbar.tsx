import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { HeartIcon, LayoutDashboardIcon, MenuIcon, SearchIcon, ShoppingBagIcon, UserIcon, XIcon } from 'lucide-react';
import { useStore } from '../../contexts/StoreContext';
import { cn } from '../../utils/format';
import { IconButton } from '../ui/Button';

const links = [
{ to: '/', label: 'Home' },
{ to: '/shop', label: 'Shop' },
{ to: '/categories', label: 'Categories' },
{ to: '/new-arrivals', label: 'New Arrivals' },
{ to: '/deals', label: 'Deals' },
{ to: '/about', label: 'About' },
{ to: '/contact', label: 'Contact' }];


export function Navbar() {
  const { itemCount, wishlist, setCartOpen, setSearchOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const location = useLocation();

  useEffect(() => setMenu(false), [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [setSearchOpen]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[400] focus:rounded-xl focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white">
        
        Skip to content
      </a>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-[200] flex justify-center px-3 pt-3 sm:px-5 sm:pt-4">
        
        <nav
          aria-label="Primary"
          className={cn(
            'glass glass-sheen flex w-full max-w-7xl items-center gap-2 rounded-[26px] px-3 py-2.5 transition-all duration-500 sm:px-4',
            scrolled ? 'shadow-lift' : 'shadow-glass'
          )}>
          
          <Link to="/" className="flex shrink-0 items-center gap-2.5 px-1" data-cursor="grow">
            <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-ink text-white">
              <span className="font-display text-[15px] font-semibold">A</span>
            </span>
            <span className="font-display text-[17px] font-semibold tracking-[-0.03em] text-ink">Deleash</span>
          </Link>

          <div className="mx-auto hidden items-center gap-0.5 lg:flex">
            {links.map((link) =>
            <NavLink key={link.to} to={link.to} end={link.to === '/'} data-cursor="grow">
                {({ isActive }) =>
              <span
                className={cn(
                  'relative rounded-2xl px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-300',
                  isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                )}>
                
                    {isActive &&
                <motion.span
                  layoutId="nav-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-2xl bg-white/90 shadow-soft" />

                }
                    <span className="relative z-10">{link.label}</span>
                  </span>
              }
              </NavLink>
            )}
          </div>

          <div className="ml-auto flex items-center gap-0.5 lg:ml-0">
            <IconButton label="Search products" onClick={() => setSearchOpen(true)}>
              <SearchIcon className="h-[18px] w-[18px]" />
            </IconButton>
            <IconButton label="Wishlist" to="/account/wishlist" badge={wishlist.length}>
              <HeartIcon className="h-[18px] w-[18px]" />
            </IconButton>
            <IconButton label="Open bag" onClick={() => setCartOpen(true)} badge={itemCount}>
              <ShoppingBagIcon className="h-[18px] w-[18px]" />
            </IconButton>
            <IconButton label="Your account" to="/account">
              <UserIcon className="h-[18px] w-[18px]" />
            </IconButton>
            <IconButton label="Admin dashboard" to="/admin" className="hidden sm:inline-flex">
              <LayoutDashboardIcon className="h-[18px] w-[18px]" />
            </IconButton>
            <IconButton label={menu ? 'Close menu' : 'Open menu'} onClick={() => setMenu((m) => !m)} className="lg:hidden">
              {menu ? <XIcon className="h-[18px] w-[18px]" /> : <MenuIcon className="h-[18px] w-[18px]" />}
            </IconButton>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menu &&
        <motion.div
          initial={{ opacity: 0, y: -16, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -12, filter: 'blur(8px)' }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-3 top-[72px] z-[190] lg:hidden">
          
            <div className="glass glass-sheen rounded-[26px] p-2.5 shadow-lift">
              {links.map((link, i) =>
            <motion.div
              key={link.to}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.04 * i }}>
              
                  <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                cn(
                  'block rounded-2xl px-4 py-3 text-[15px] font-medium transition',
                  isActive ? 'bg-white/90 text-ink shadow-soft' : 'text-ink-muted hover:bg-white/60 hover:text-ink'
                )
                }>
                
                    {link.label}
                  </NavLink>
                </motion.div>
            )}
              <NavLink to="/admin" className="mt-1 block rounded-2xl px-4 py-3 text-[15px] font-medium text-ink-muted hover:bg-white/60 hover:text-ink">
                Admin dashboard
              </NavLink>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </>);

}