import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ClockIcon, CornerDownLeftIcon, SearchIcon, SparklesIcon, TrendingUpIcon, XIcon } from 'lucide-react';
import { useStore } from '../../contexts/StoreContext';
import { products } from '../../data/products';
import { categories, popularSearches, recentSearches } from '../../data/categories';
import { cn, formatKES } from '../../utils/format';
import { Skeleton } from '../ui/Feedback';

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSearchOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [searchOpen, setSearchOpen]);

  useEffect(() => {
    if (!query) return;
    setLoading(true);
    const t = window.setTimeout(() => setLoading(false), 320);
    return () => window.clearTimeout(t);
  }, [query]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products.
    filter(
      (p) =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tags.some((t) => t.includes(q))
    ).
    slice(0, 6);
  }, [query]);

  const go = (slug: string) => {
    setSearchOpen(false);
    setQuery('');
    navigate(`/product/${slug}`);
  };

  return (
    <AnimatePresence>
      {searchOpen &&
      <div className="fixed inset-0 z-[260] flex items-start justify-center p-3 pt-[12vh] sm:p-6 sm:pt-[14vh]">
          <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSearchOpen(false)}
          className="absolute inset-0 bg-ink/30 backdrop-blur-xl" />
        
          <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search"
          initial={{ opacity: 0, y: -24, scale: 0.97, filter: 'blur(12px)' }}
          animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -16, scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="glass glass-sheen relative flex max-h-[74vh] w-full max-w-2xl flex-col overflow-hidden rounded-[28px] shadow-lift">
          
            <div className="flex items-center gap-3 border-b border-white/60 px-5 py-4">
              <SearchIcon className="h-5 w-5 shrink-0 text-ink-faint" />
              <input
              autoFocus
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, brands, categories…"
              aria-label="Search products"
              className="flex-1 bg-transparent text-[16px] text-ink outline-none placeholder:text-ink-faint" />
            
              <kbd className="hidden rounded-lg border border-white/70 bg-white/70 px-2 py-1 text-[10px] font-semibold text-ink-faint sm:block">
                ESC
              </kbd>
              <button onClick={() => setSearchOpen(false)} aria-label="Close search" className="rounded-lg p-1.5 text-ink-muted hover:bg-white/70">
                <XIcon className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {!query &&
            <div className="space-y-6">
                  <Section icon={<ClockIcon className="h-3.5 w-3.5" />} title="Recent">
                    {recentSearches.map((s) =>
                <Chip key={s} onClick={() => setQuery(s)}>
                        {s}
                      </Chip>
                )}
                  </Section>
                  <Section icon={<TrendingUpIcon className="h-3.5 w-3.5" />} title="Popular right now">
                    {popularSearches.map((s) =>
                <Chip key={s} onClick={() => setQuery(s)}>
                        {s}
                      </Chip>
                )}
                  </Section>
                  <div>
                    <Label icon={<SparklesIcon className="h-3.5 w-3.5" />}>Browse categories</Label>
                    <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {categories.slice(0, 8).map((c) =>
                  <button
                    key={c.id}
                    onClick={() => {
                      setSearchOpen(false);
                      navigate(`/shop?category=${c.slug}`);
                    }}
                    data-cursor="grow"
                    className="rounded-2xl border border-white/70 bg-white/60 px-3 py-3 text-left text-[13px] font-medium text-ink transition hover:-translate-y-0.5 hover:shadow-soft">
                    
                          {c.name}
                          <span className="block text-[11px] text-ink-faint">{c.count} items</span>
                        </button>
                  )}
                    </div>
                  </div>
                </div>
            }

              {query && loading &&
            <div className="space-y-2">
                  {[0, 1, 2].map((i) =>
              <div key={i} className="flex items-center gap-3 rounded-2xl p-2">
                      <Skeleton className="h-14 w-14 rounded-xl" />
                      <div className="flex-1">
                        <Skeleton className="h-3 w-1/3" />
                        <Skeleton className="mt-2 h-3 w-1/2" />
                      </div>
                    </div>
              )}
                </div>
            }

              {query && !loading && results.length === 0 &&
            <div className="py-12 text-center">
                  <p className="font-display text-base font-semibold text-ink">No matches for “{query}”</p>
                  <p className="mt-1 text-sm text-ink-muted">Try a brand, category, or a broader term.</p>
                </div>
            }

              {query && !loading && results.length > 0 &&
            <ul className="space-y-1">
                  {results.map((p, i) =>
              <motion.li
                key={p.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}>
                
                      <button
                  onClick={() => go(p.slug)}
                  data-cursor="grow"
                  className="group flex w-full items-center gap-3 rounded-2xl p-2 text-left transition hover:bg-white/70">
                  
                        <img src={p.images[0]} alt="" className="h-14 w-14 rounded-xl object-cover" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold text-ink">{p.name}</span>
                          <span className="block truncate text-xs text-ink-muted">
                            {p.brand} · {p.category}
                          </span>
                        </span>
                        <span className="text-sm font-semibold text-ink">{formatKES(p.price)}</span>
                        <CornerDownLeftIcon className="h-4 w-4 text-ink-faint opacity-0 transition group-hover:opacity-100" />
                      </button>
                    </motion.li>
              )}
                </ul>
            }
            </div>
          </motion.div>
        </div>
      }
    </AnimatePresence>);

}

function Label({ icon, children }: {icon: React.ReactNode;children: React.ReactNode;}) {
  return (
    <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
      {icon}
      {children}
    </p>);

}

function Section({ icon, title, children }: {icon: React.ReactNode;title: string;children: React.ReactNode;}) {
  return (
    <div>
      <Label icon={icon}>{title}</Label>
      <div className="mt-3 flex flex-wrap gap-2">{children}</div>
    </div>);

}

function Chip({ onClick, children }: {onClick: () => void;children: React.ReactNode;}) {
  return (
    <button
      onClick={onClick}
      data-cursor="grow"
      className={cn(
        'rounded-full border border-white/70 bg-white/60 px-3.5 py-1.5 text-[13px] font-medium text-ink-muted transition hover:bg-white hover:text-ink'
      )}>
      
      {children}
    </button>);

}