import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BellIcon,
  BoxesIcon,
  FileTextIcon,
  ImageIcon,
  LayoutDashboardIcon,
  MenuIcon,
  MessageSquareIcon,
  PackageIcon,
  PercentIcon,
  PieChartIcon,
  SearchIcon,
  SettingsIcon,
  ShoppingCartIcon,
  StoreIcon,
  TagsIcon,
  UsersIcon,
  XIcon } from
'lucide-react';
import { GlassCard } from '../../components/ui/Glass';
import { IconButton, MagneticButton } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Primitives';
import { cn } from '../../utils/format';
import { useAuth } from '../../lib/auth';
import { notifications } from '../../data/commerce';

const groups: {title: string;items: {to: string;label: string;icon: React.ElementType;end?: boolean;badge?: number;}[];}[] = [
{
  title: 'Overview',
  items: [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboardIcon, end: true },
  { to: '/admin/reports', label: 'Reports', icon: PieChartIcon }]

},
{
  title: 'Catalogue',
  items: [
  { to: '/admin/products', label: 'Products', icon: PackageIcon },
  { to: '/admin/categories', label: 'Categories', icon: TagsIcon },
  { to: '/admin/inventory', label: 'Inventory', icon: BoxesIcon },
  { to: '/admin/discounts', label: 'Discounts', icon: PercentIcon }]

},
{
  title: 'Customers',
  items: [
  { to: '/admin/orders', label: 'Orders', icon: ShoppingCartIcon, badge: 3 },
  { to: '/admin/customers', label: 'Customers', icon: UsersIcon },
  { to: '/admin/reviews', label: 'Reviews', icon: MessageSquareIcon, badge: 2 }]

},
{
  title: 'Content',
  items: [
  { to: '/admin/media', label: 'Media library', icon: ImageIcon },
  { to: '/admin/content', label: 'Pages & blogs', icon: FileTextIcon },
  { to: '/admin/notifications', label: 'Notifications', icon: BellIcon },
  { to: '/admin/settings', label: 'Settings', icon: SettingsIcon }]

}];


export function AdminLayout() {
  const [open, setOpen] = useState(false);
  const [panel, setPanel] = useState(false);
  const { user } = useAuth();
  const unread = notifications.filter((n) => n.unread).length;
  const initials = (user?.name || 'A').split(' ').map((w: string) => w[0]).join('').toUpperCase().slice(0, 2);

  const sidebar =
  <div className="flex h-full flex-col">
      <Link to="/admin" className="flex items-center gap-2.5 px-3 py-1">
        <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-ink font-display text-[15px] font-semibold text-white">A</span>
        <div>
          <p className="font-display text-[15px] font-semibold tracking-[-0.03em] text-ink">Delish Admin</p>
          <p className="text-[10px] uppercase tracking-[0.14em] text-ink-faint">Nairobi store</p>
        </div>
      </Link>

      <nav aria-label="Admin sections" className="mt-6 flex-1 space-y-6 overflow-y-auto px-1 pb-4">
        {groups.map((group) =>
      <div key={group.title}>
            <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-faint">{group.title}</p>
            <div className="mt-2 space-y-0.5">
              {group.items.map((item) =>
          <NavLink key={item.to} to={item.to} end={item.end} onClick={() => setOpen(false)}>
                  {({ isActive }) =>
            <span
              className={cn(
                'relative flex items-center gap-2.5 rounded-2xl px-3 py-2.5 text-[13.5px] font-medium transition-colors duration-300',
                isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
              )}>
              
                      {isActive &&
              <motion.span
                layoutId="admin-nav"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-2xl bg-white shadow-soft" />

              }
                      <item.icon className="relative z-10 h-4 w-4" />
                      <span className="relative z-10">{item.label}</span>
                      {item.badge &&
              <span className="relative z-10 ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-electric px-1.5 text-[10px] font-semibold text-white">
                          {item.badge}
                        </span>
              }
                    </span>
            }
                </NavLink>
          )}
            </div>
          </div>
      )}
      </nav>

      <div className="border-t border-white/60 px-2 pt-3">
        <MagneticButton to="/" variant="glass" size="sm" className="w-full">
          <StoreIcon className="h-3.5 w-3.5" /> View storefront
        </MagneticButton>
      </div>
    </div>;


  return (
    <div className="flex min-h-screen w-full">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[268px] shrink-0 p-4 lg:block">
        <GlassCard className="h-full p-3">{sidebar}</GlassCard>
      </aside>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {open &&
        <div className="fixed inset-0 z-[250] lg:hidden">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="absolute inset-0 bg-ink/25 backdrop-blur-md" />
            <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            className="glass absolute inset-y-0 left-0 w-[280px] p-3 shadow-lift">
            
              {sidebar}
            </motion.aside>
          </div>
        }
      </AnimatePresence>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-[100] p-4 pb-2">
          <GlassCard className="flex items-center gap-2 px-3 py-2.5">
            <IconButton label="Open menu" onClick={() => setOpen(true)} className="lg:hidden">
              <MenuIcon className="h-[18px] w-[18px]" />
            </IconButton>

            <div className="relative hidden max-w-md flex-1 sm:block">
              <SearchIcon className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint" />
              <label htmlFor="admin-search" className="sr-only">
                Search the admin
              </label>
              <input
                id="admin-search"
                type="search"
                placeholder="Search orders, products, customers…"
                className="h-10 w-full rounded-2xl border border-white/70 bg-white/65 pl-10 pr-4 text-sm text-ink outline-none transition focus:border-electric/60 focus:shadow-glow" />
              
            </div>

            <div className="ml-auto flex items-center gap-1.5">
              <Badge tone="emerald">Live</Badge>
              <IconButton label="Notifications" onClick={() => setPanel((p) => !p)} badge={unread}>
                <BellIcon className="h-[18px] w-[18px]" />
              </IconButton>
              <span className="ml-1 flex items-center gap-2.5 rounded-2xl border border-white/70 bg-white/60 py-1 pl-1 pr-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-ink text-[11px] font-semibold text-white">{initials}</span>
                <span className="hidden text-left sm:block">
                  <span className="block text-[12px] font-semibold leading-tight text-ink">{user?.name || 'Admin'}</span>
                  <span className="block text-[10px] leading-tight text-ink-faint capitalize">{user?.role?.replace('super', 'Super ') || 'Admin'}</span>
                </span>
              </span>
            </div>
          </GlassCard>

          <AnimatePresence>
            {panel &&
            <motion.div
              initial={{ opacity: 0, y: -10, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -8 }}
              className="absolute right-4 top-[74px] w-[min(22rem,calc(100vw-2rem))]">
              
                <GlassCard className="p-3 shadow-lift">
                  <div className="flex items-center justify-between px-2 pb-2">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">Notifications</p>
                    <button onClick={() => setPanel(false)} aria-label="Close notifications" className="rounded-lg p-1 text-ink-faint hover:bg-white/70">
                      <XIcon className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <ul className="max-h-80 space-y-1 overflow-y-auto">
                    {notifications.map((n) =>
                  <li key={n.id} className={cn('rounded-2xl px-3 py-2.5', n.unread && 'bg-white/70')}>
                        <p className="text-[13px] font-semibold text-ink">{n.title}</p>
                        <p className="mt-0.5 text-[11px] text-ink-muted">{n.body}</p>
                        <p className="mt-1 text-[10px] text-ink-faint">{n.time}</p>
                      </li>
                  )}
                  </ul>
                </GlassCard>
              </motion.div>
            }
          </AnimatePresence>
        </header>

        <main className="min-w-0 flex-1 px-4 pb-10 pt-2">
          <Outlet />
        </main>
      </div>
    </div>);

}