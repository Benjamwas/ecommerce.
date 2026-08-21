
import { Link } from 'react-router-dom';
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis
} from 'recharts';
import {
  BanknoteIcon, CheckCircle2Icon, ClockIcon, EyeIcon, PackagePlusIcon, PercentIcon, ShoppingCartIcon, TrendingUpIcon, UsersIcon
} from 'lucide-react';
import { GlassCard } from '../../components/ui/Glass';
import { MagneticButton } from '../../components/ui/Button';
import { Badge, ProgressBar } from '../../components/ui/Primitives';
import { AdminHeader, DataTable, StatCard, StatusPill } from '../../components/admin/AdminUI';
import { useDashboard, useRevenue, useChannelSplit, useTopProducts, useTraffic, useOrders, useCustomers } from '../../lib/hooks';
import { formatCompact, formatKES } from '../../utils/format';

const tooltipStyle = {
  borderRadius: 16, border: '1px solid rgba(255,255,255,0.7)', background: 'rgba(255,255,255,0.9)',
  backdropFilter: 'blur(16px)', boxShadow: '0 12px 40px -12px rgba(15,16,32,0.25)', fontSize: 12,
};

export function AdminDashboard() {
  const { data: dash } = useDashboard();
  const { data: revenue } = useRevenue();
  const { data: channelSplit } = useChannelSplit();
  const { data: topProds } = useTopProducts();
  const { data: traffic } = useTraffic();
  const { data: ordersData } = useOrders();
  const { data: customersData } = useCustomers();

  const orders = ordersData?.items || [];
  const customers = customersData?.items || [];
  const d = dash || {};

  return (
    <div className="space-y-4">
      <AdminHeader
        title="Dashboard"
        subtitle="Here is how the store is performing today."
        actions={
          <>
            <MagneticButton to="/admin/products/new" size="sm">
              <PackagePlusIcon className="h-3.5 w-3.5" /> New product
            </MagneticButton>
            <MagneticButton to="/admin/discounts" variant="glass" size="sm">
              <PercentIcon className="h-3.5 w-3.5" /> Create discount
            </MagneticButton>
            <MagneticButton to="/admin/reports" variant="glass" size="sm">
              Export report
            </MagneticButton>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Revenue" value={formatKES(d.revenue || 0)} icon={<BanknoteIcon className="h-4 w-4" />} accent="emerald" />
        <StatCard label="Orders" value={String(d.orders || 0)} icon={<ShoppingCartIcon className="h-4 w-4" />} accent="blue" />
        <StatCard label="Customers" value={String(d.customers || 0)} icon={<UsersIcon className="h-4 w-4" />} accent="purple" />
        <StatCard label="Active products" value={String(d.activeProducts || 0)} icon={<TrendingUpIcon className="h-4 w-4" />} accent="cyan" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Pending orders" value={String(d.pendingOrders || 0)} icon={<ClockIcon className="h-4 w-4" />} accent="purple" />
        <StatCard label="Total stock" value={String(d.totalStock || 0)} icon={<PackagePlusIcon className="h-4 w-4" />} accent="blue" />
        <StatCard label="Pending reviews" value={String(d.pendingReviews || 0)} icon={<CheckCircle2Icon className="h-4 w-4" />} accent="emerald" />
        <StatCard label="Products sold" value={formatCompact(d.revenue ? Math.floor(d.revenue / 3500) : 0)} icon={<EyeIcon className="h-4 w-4" />} accent="cyan" />
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <GlassCard className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Revenue</h2>
              <p className="mt-0.5 text-xs text-ink-muted">Gross merchandise value</p>
            </div>
          </div>
          <div className="mt-6 h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenue || []} margin={{ left: -18, right: 6, top: 6 }}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0a84ff" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="#0a84ff" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="4 4" stroke="rgba(11,11,15,0.06)" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#8d8d9c' }} />
                <YAxis tickFormatter={(v) => `${v / 1_000_000}M`} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#8d8d9c' }} />
                <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => formatKES(v)} />
                <Area type="monotone" dataKey="revenue" stroke="#0a84ff" strokeWidth={2.5} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <div className="space-y-4">
          <GlassCard className="p-6">
            <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Payment mix</h2>
            <div className="mt-2 h-[190px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={channelSplit || []} dataKey="value" nameKey="name" innerRadius={52} outerRadius={78} paddingAngle={3} strokeWidth={0}>
                    {(channelSplit || []).map((entry: any) => <Cell key={entry.name} fill={entry.color} />)}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} formatter={(v: number) => `${v}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="mt-2 grid grid-cols-2 gap-2">
              {(channelSplit || []).map((c: any) => (
                <li key={c.name} className="flex items-center gap-2 text-[12px] text-ink-muted">
                  <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
                  {c.name} · <span className="font-semibold text-ink">{c.value}%</span>
                </li>
              ))}
            </ul>
          </GlassCard>

          <GlassCard className="p-6">
            <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Visitors this week</h2>
            <div className="mt-4 h-[150px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={traffic || []} margin={{ left: -24, right: 4 }}>
                  <CartesianGrid strokeDasharray="4 4" stroke="rgba(11,11,15,0.06)" vertical={false} />
                  <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#8d8d9c' }} />
                  <YAxis tickFormatter={(v) => `${v / 1000}k`} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#8d8d9c' }} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="visitors" fill="#7c5cff" radius={[8, 8, 0, 0]} maxBarSize={26} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.6fr_1fr]">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Recent orders</h2>
            <Link to="/admin/orders" className="text-sm font-semibold text-electric hover:underline">View all</Link>
          </div>
          <DataTable
            rows={orders.slice(0, 5)}
            columns={[
              { key: 'id', label: 'Order', render: (o: any) => <span className="font-semibold text-ink">{o.id}</span> },
              { key: 'customer', label: 'Customer', render: (o: any) => <span className="text-ink-muted">{o.customers?.name || '—'}</span> },
              { key: 'stage', label: 'Status', render: (o: any) => <StatusPill status={o.stage} /> },
              { key: 'total', label: 'Total', align: 'right' as const, render: (o: any) => <span className="font-semibold text-ink">{formatKES(o.total)}</span> },
            ]}
          />
        </div>

        <div className="space-y-4">
          <GlassCard className="p-6">
            <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Top products</h2>
            <ul className="mt-4 space-y-4">
              {(topProds || []).map((p: any) => (
                <li key={p.name}>
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-[13px] font-semibold text-ink">{p.name}</p>
                    <span className={p.trend >= 0 ? 'text-[11px] font-semibold text-emerald2' : 'text-[11px] font-semibold text-rose-500'}>
                      {p.trend >= 0 ? '+' : ''}{p.trend}%
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-ink-faint">{p.units.toLocaleString()} units · {formatKES(p.revenue)}</p>
                  <div className="mt-2">
                    <ProgressBar value={p.units / 5210 * 100} tone={p.trend >= 0 ? 'blue' : 'rose'} />
                  </div>
                </li>
              ))}
            </ul>
          </GlassCard>

          <GlassCard className="p-6">
            <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Newest customers</h2>
            <ul className="mt-4 space-y-3">
              {customers.slice(0, 4).map((c: any) => (
                <li key={c.id} className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-ink text-[11px] font-semibold text-white">{c.initials}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-semibold text-ink">{c.name}</p>
                    <p className="text-[11px] text-ink-faint">{c.city} · joined {c.joined}</p>
                  </div>
                  <Badge tone={c.tier === 'Platinum' ? 'purple' : c.tier === 'Gold' ? 'amber' : 'neutral'}>{c.tier}</Badge>
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
