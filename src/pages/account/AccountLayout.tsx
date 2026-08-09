import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BellIcon,
  CreditCardIcon,
  DownloadIcon,
  HeartIcon,
  LifeBuoyIcon,
  MapPinIcon,
  PackageIcon,
  RotateCcwIcon,
  SettingsIcon,
  UserIcon } from
'lucide-react';
import { GlassCard } from '../../components/ui/Glass';
import { Badge, Breadcrumbs } from '../../components/ui/Primitives';
import { cn } from '../../utils/format';
import { customers } from '../../data/commerce';

const nav = [
{ to: '/account', label: 'Profile', icon: UserIcon, end: true },
{ to: '/account/orders', label: 'Orders', icon: PackageIcon },
{ to: '/account/wishlist', label: 'Wishlist', icon: HeartIcon },
{ to: '/account/addresses', label: 'Addresses', icon: MapPinIcon },
{ to: '/account/payments', label: 'Payment methods', icon: CreditCardIcon },
{ to: '/account/notifications', label: 'Notifications', icon: BellIcon },
{ to: '/account/returns', label: 'Returns', icon: RotateCcwIcon },
{ to: '/account/support', label: 'Support', icon: LifeBuoyIcon },
{ to: '/account/downloads', label: 'Downloads', icon: DownloadIcon },
{ to: '/account/settings', label: 'Settings', icon: SettingsIcon }];


export function AccountLayout() {
  const me = customers[0];

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Account' }]} />

      <GlassCard className="mt-6 flex flex-wrap items-center gap-5 p-6">
        <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-ink font-display text-xl font-semibold text-white">
          {me.initials}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink">{me.name}</h1>
            <Badge tone="purple">{me.tier} member</Badge>
          </div>
          <p className="mt-1 text-sm text-ink-muted">
            {me.email} · {me.orders} orders · {me.loyalty.toLocaleString()} points
          </p>
        </div>
        <div className="flex gap-6">
          {[
          { k: 'Lifetime spend', v: `KSh ${me.spent.toLocaleString()}` },
          { k: 'Member since', v: me.joined }].
          map((s) =>
          <div key={s.k}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">{s.k}</p>
              <p className="mt-1 text-[13px] font-semibold text-ink">{s.v}</p>
            </div>
          )}
        </div>
      </GlassCard>

      <div className="mt-4 grid gap-4 lg:grid-cols-[248px_1fr] lg:items-start">
        <nav aria-label="Account sections" className="lg:sticky lg:top-28">
          <GlassCard className="no-scrollbar flex gap-1 overflow-x-auto p-2 lg:flex-col">
            {nav.map((item) =>
            <NavLink key={item.to} to={item.to} end={item.end} className="shrink-0">
                {({ isActive }) =>
              <span
                className={cn(
                  'relative flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-[13.5px] font-medium transition-colors duration-300',
                  isActive ? 'text-ink' : 'text-ink-muted hover:text-ink'
                )}>
                
                    {isActive &&
                <motion.span
                  layoutId="account-nav"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-2xl bg-white shadow-soft" />

                }
                    <item.icon className="relative z-10 h-4 w-4" />
                    <span className="relative z-10 whitespace-nowrap">{item.label}</span>
                  </span>
              }
              </NavLink>
            )}
          </GlassCard>
        </nav>

        <div className="min-w-0">
          <Outlet />
        </div>
      </div>
    </div>);

}