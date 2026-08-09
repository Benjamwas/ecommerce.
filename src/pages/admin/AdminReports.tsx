import React, { useState } from 'react';
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { FileDownIcon, FileSpreadsheetIcon, FileTextIcon } from 'lucide-react';
import { AdminHeader, DataTable, StatCard } from '../../components/admin/AdminUI';
import { GlassCard } from '../../components/ui/Glass';
import { MagneticButton } from '../../components/ui/Button';
import { Select } from '../../components/ui/Field';
import { Tabs } from '../../components/ui/Primitives';
import { monthlyRevenue, topProducts, weeklyTraffic } from '../../data/analytics';
import { customers } from '../../data/commerce';
import { formatKES } from '../../utils/format';
import { useStore } from '../../contexts/StoreContext';

const tooltipStyle = {
  borderRadius: 16,
  border: '1px solid rgba(255,255,255,0.7)',
  background: 'rgba(255,255,255,0.9)',
  backdropFilter: 'blur(16px)',
  fontSize: 12
};

export function AdminReports() {
  const { toast } = useStore();
  const [range, setRange] = useState('12m');
  const [tab, setTab] = useState('sales');

  const exportAs = (format: string) => toast({ title: `${format} export queued`, description: 'Ready in your downloads shortly', variant: 'success' });

  return (
    <div className="space-y-4">
      <AdminHeader
        title="Reports"
        subtitle="Sales, products, customers, payments, traffic and inventory"
        actions={
        <>
            <MagneticButton variant="glass" size="sm" onClick={() => exportAs('CSV')}>
              <FileTextIcon className="h-3.5 w-3.5" /> CSV
            </MagneticButton>
            <MagneticButton variant="glass" size="sm" onClick={() => exportAs('Excel')}>
              <FileSpreadsheetIcon className="h-3.5 w-3.5" /> Excel
            </MagneticButton>
            <MagneticButton size="sm" onClick={() => exportAs('PDF')}>
              <FileDownIcon className="h-3.5 w-3.5" /> PDF
            </MagneticButton>
          </>
        } />
      

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Revenue (12 months)" value="KSh 79.0M" delta={18} accent="emerald" />
        <StatCard label="Orders" value="22,270" delta={14} accent="blue" />
        <StatCard label="Average order value" value={formatKES(3548)} delta={3.6} accent="purple" />
        <StatCard label="Refund rate" value="1.8%" delta={-0.4} accent="cyan" />
      </div>

      <GlassCard className="flex flex-wrap items-center gap-3 p-4">
        <div className="w-full sm:w-56">
          <Select
            label="Date range"
            value={range}
            onChange={setRange}
            options={[
            { label: 'Last 12 months', value: '12m' },
            { label: 'Last 90 days', value: '90d' },
            { label: 'Last 30 days', value: '30d' },
            { label: 'This week', value: '7d' }]
            } />
          
        </div>
        <Tabs
          tabs={[
          { id: 'sales', label: 'Sales' },
          { id: 'products', label: 'Products' },
          { id: 'customers', label: 'Customers' },
          { id: 'traffic', label: 'Traffic' }]
          }
          active={tab}
          onChange={setTab}
          className="ml-auto" />
        
      </GlassCard>

      {tab === 'sales' &&
      <GlassCard className="p-6">
          <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Revenue and orders</h2>
          <div className="mt-6 h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyRevenue} margin={{ left: -14, right: 8, top: 6 }}>
                <CartesianGrid strokeDasharray="4 4" stroke="rgba(11,11,15,0.06)" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#8d8d9c' }} />
                <YAxis yAxisId="left" tickFormatter={(v) => `${v / 1_000_000}M`} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#8d8d9c' }} />
                <YAxis yAxisId="right" orientation="right" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#8d8d9c' }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Line yAxisId="left" type="monotone" dataKey="revenue" stroke="#0a84ff" strokeWidth={2.5} dot={false} />
                <Line yAxisId="right" type="monotone" dataKey="orders" stroke="#7c5cff" strokeWidth={2} strokeDasharray="5 4" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      }

      {tab === 'products' &&
      <DataTable
        rows={topProducts.map((p, i) => ({ id: `tp${i}`, ...p }))}
        columns={[
        { key: 'name', label: 'Product', render: (p) => <span className="font-semibold text-ink">{p.name}</span> },
        { key: 'units', label: 'Units sold', align: 'right', render: (p) => <span className="text-ink-muted">{p.units.toLocaleString()}</span> },
        { key: 'revenue', label: 'Revenue', align: 'right', render: (p) => <span className="font-semibold text-ink">{formatKES(p.revenue)}</span> },
        {
          key: 'trend',
          label: 'Trend',
          align: 'right',
          render: (p) =>
          <span className={p.trend >= 0 ? 'font-semibold text-emerald2' : 'font-semibold text-rose-500'}>
                  {p.trend >= 0 ? '+' : ''}
                  {p.trend}%
                </span>

        }]
        } />

      }

      {tab === 'customers' &&
      <DataTable
        rows={customers}
        columns={[
        { key: 'name', label: 'Customer', render: (c) => <span className="font-semibold text-ink">{c.name}</span> },
        { key: 'orders', label: 'Orders', align: 'right', render: (c) => <span className="text-ink-muted">{c.orders}</span> },
        { key: 'spent', label: 'Lifetime spend', align: 'right', render: (c) => <span className="font-semibold text-ink">{formatKES(c.spent)}</span> },
        { key: 'tier', label: 'Tier', render: (c) => <span className="text-ink-muted">{c.tier}</span> },
        { key: 'city', label: 'City', render: (c) => <span className="text-ink-muted">{c.city}</span> }]
        } />

      }

      {tab === 'traffic' &&
      <GlassCard className="p-6">
          <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Visitors and conversion</h2>
          <div className="mt-6 h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyTraffic} margin={{ left: -16, right: 8 }}>
                <CartesianGrid strokeDasharray="4 4" stroke="rgba(11,11,15,0.06)" vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#8d8d9c' }} />
                <YAxis tickFormatter={(v) => `${v / 1000}k`} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#8d8d9c' }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="visitors" fill="#22d3ee" radius={[8, 8, 0, 0]} maxBarSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      }
    </div>);

}