import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GridIcon, HeartIcon, HomeIcon, SearchIcon, ShoppingBagIcon } from 'lucide-react';
import { useStore } from '../../contexts/StoreContext';
import { cn } from '../../utils/format';

/** Floating bottom navigation for touch devices. */
export function MobileTabBar() {
  const { itemCount, setSearchOpen, setCartOpen } = useStore();

  const item = (active: boolean) =>
  cn(
    'flex h-14 w-14 flex-col items-center justify-center gap-1 rounded-2xl text-[10px] font-medium transition-colors duration-300',
    active ? 'text-ink' : 'text-ink-faint'
  );

  return (
    <motion.nav
      aria-label="Mobile navigation"
      initial={{ y: 90 }}
      animate={{ y: 0 }}
      transition={{ delay: 0.3, type: 'spring', stiffness: 260, damping: 28 }}
      className="fixed inset-x-4 bottom-4 z-[200] lg:hidden">
      
      <div className="glass glass-sheen flex items-center justify-around rounded-[26px] px-2 py-1.5 shadow-lift">
        <NavLink to="/" end className={({ isActive }) => item(isActive)}>
          <HomeIcon className="h-5 w-5" />
          Home
        </NavLink>
        <NavLink to="/shop" className={({ isActive }) => item(isActive)}>
          <GridIcon className="h-5 w-5" />
          Shop
        </NavLink>
        <button onClick={() => setSearchOpen(true)} className={item(false)} aria-label="Search">
          <SearchIcon className="h-5 w-5" />
          Search
        </button>
        <NavLink to="/account/wishlist" className={({ isActive }) => item(isActive)}>
          <HeartIcon className="h-5 w-5" />
          Saved
        </NavLink>
        <button onClick={() => setCartOpen(true)} className={cn(item(false), 'relative')} aria-label="Open bag">
          <ShoppingBagIcon className="h-5 w-5" />
          Bag
          {itemCount > 0 &&
          <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-electric px-1 text-[9px] font-semibold text-white">
              {itemCount}
            </span>
          }
        </button>
      </div>
    </motion.nav>);

}