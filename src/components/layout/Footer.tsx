import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { InstagramIcon, SendIcon, TwitterIcon, YoutubeIcon } from 'lucide-react';
import { useStore } from '../../contexts/StoreContext';
import { GlassCard } from '../ui/Glass';
import { MagneticButton } from '../ui/Button';

const columns = [
{
  title: 'Shop',
  links: [
  { label: 'All products', to: '/shop' },
  { label: 'New arrivals', to: '/new-arrivals' },
  { label: 'Deals', to: '/deals' },
  { label: 'Categories', to: '/categories' }]

},
{
  title: 'Account',
  links: [
  { label: 'Your orders', to: '/account/orders' },
  { label: 'Track an order', to: '/track' },
  { label: 'Wishlist', to: '/account/wishlist' },
  { label: 'Returns', to: '/account/returns' }]

},
{
  title: 'Company',
  links: [
  { label: 'About Aurea', to: '/about' },
  { label: 'Contact', to: '/contact' },
  { label: 'Support', to: '/account/support' },
  { label: 'Admin', to: '/admin' }]

}];


export function Footer() {
  const { toast } = useStore();
  const [email, setEmail] = useState('');

  return (
    <footer className="relative mx-auto w-full max-w-7xl px-4 pb-28 pt-16 sm:px-6 lg:pb-16">
      <GlassCard className="overflow-hidden p-8 sm:p-10">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-ink text-white">
                <span className="font-display text-[15px] font-semibold">A</span>
              </span>
              <span className="font-display text-[17px] font-semibold tracking-[-0.03em] text-ink">Aurea</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
              Considered technology, apparel and home goods. Delivered across Kenya in 24 hours, paid for however suits you —
              M-Pesa included.
            </p>
            <form
              className="mt-6 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                if (!email.includes('@')) {
                  toast({ title: 'Enter a valid email', variant: 'error' });
                  return;
                }
                toast({ title: 'You are on the list', description: 'Watch for early access drops', variant: 'success' });
                setEmail('');
              }}>
              
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-12 flex-1 rounded-2xl border border-white/70 bg-white/70 px-4 text-sm text-ink outline-none transition focus:border-electric/60 focus:shadow-glow" />
              
              <MagneticButton type="submit" size="md" aria-label="Subscribe">
                <SendIcon className="h-4 w-4" />
              </MagneticButton>
            </form>
            <div className="mt-6 flex gap-2">
              {[InstagramIcon, TwitterIcon, YoutubeIcon].map((Icon, i) =>
              <a
                key={i}
                href="#"
                aria-label="Social profile"
                data-cursor="grow"
                className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/70 bg-white/60 text-ink-muted transition hover:-translate-y-0.5 hover:text-ink hover:shadow-soft">
                
                  <Icon className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {columns.map((col) =>
            <div key={col.title}>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-faint">{col.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) =>
                <li key={link.label}>
                      <Link to={link.to} className="text-sm text-ink-muted transition hover:text-ink">
                        {link.label}
                      </Link>
                    </li>
                )}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/60 pt-6 text-xs text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Aurea Commerce Ltd. Nairobi, Kenya.</p>
          <div className="flex flex-wrap gap-4">
            <a href="#" className="transition hover:text-ink">
              Privacy
            </a>
            <a href="#" className="transition hover:text-ink">
              Terms
            </a>
            <a href="#" className="transition hover:text-ink">
              Shipping policy
            </a>
            <span className="font-semibold text-emerald2">M-Pesa accepted</span>
          </div>
        </div>
      </GlassCard>
    </footer>);

}