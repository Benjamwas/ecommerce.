import { useState } from 'react';
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { FileDownIcon, FileSpreadsheetIcon, FileTextIcon } from 'lucide-react';
import { AdminHeader, DataTable, StatCard } from '../../components/admin/AdminUI';
import { GlassCard } from '../../components/ui/Glass';
import { MagneticButton } from '../../components/ui/Button';
import { Tabs } from '../../components/ui/Primitives';
import { Select } from '../../components/ui/Field';
import { useRevenue, useTopProducts, useTraffic, useCustomers } from '../../lib/hooks';
import { formatKES } from '../../utils/format';
import { useStore } from '../../contexts/StoreContext';

const tooltipStyle = { borderRadius: 16, border: '1px solid rgba(255,255,255,0.7)', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(16px)', fontSize: 12 };

export function AdminReports() {
  const { toast } = useStore();
  const [range, setRange] = useState('12m');
  const [tab, setTab] = useState('sales');
  const { data: revenue } = useRevenue();
  const { data: topProds } = useTopProducts();
  const { data: traffic } = useTraffic();
  const { data: customersData } = useCustomers();

  const exportAs = (fmt: string) => toast({ title: `${fmt} export queued`, variant: 'success' });

  return (
    <div className="space-y-4">
      <AdminHeader
        title="Reports"
        subtitle="Sales, products, customers, traffic"
        actions={
          <>
            <MagneticButton variant="glass" size="sm" onClick={() => exportAs('CSV')}><FileTextIcon className="h-3.5 w-3.5" /> CSV</MagneticButton>
            <MagneticButton variant="glass" size="sm" onClick={() => exportAs('Excel')}><FileSpreadsheetIcon className="h-3.5 w-3.5" /> Excel</MagneticButton>
            <MagneticButton size="sm" onClick={() => exportAs('PDF')}><FileDownIcon className="h-3.5 w-3.5" /> PDF</MagneticButton>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Revenue" value={formatKES((revenue || []).reduce((s: number, r: any) => s + r.revenue, 0))} accent="emerald" />
        <StatCard label="Orders" value={String((revenue || []).reduce((s: number, r: any) => s + r.orders, 0))} accent="blue" />
      </div>

      <GlassCard className="flex flex-wrap items-center gap-3 p-4">
        <div className="w-full sm:w-56">
          <Select label="Date range" value={range} onChange={setRange} options={[{ label: 'Last 12 months', value: '12m' }, { label: 'Last 90 days', value: '90d' }, { label: 'Last 30 days', value: '30d' }]} />
        </div>
        <Tabs tabs={[{ id: 'sales', label: 'Sales' }, { id: 'products', label: 'Products' }, { id: 'customers', label: 'Customers' }, { id: 'traffic', label: 'Traffic' }]} active={tab} onChange={setTab} className="ml-auto" />
      </GlassCard>

      {tab === 'sales' && (
        <GlassCard className="p-6">
          <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Revenue and orders</h2>
          <div className="mt-6 h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenue || []} margin={{ left: -14, right: 8, top: 6 }}>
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
      )}

      {tab === 'products' && (
        <DataTable rows={(topProds || []).map((p: any, i: number) => ({ id: `tp${i}`, ...p }))} columns={[
          { key: 'name', label: 'Product', render: (p: any) => <span className="font-semibold text-ink">{p.name}</span> },
          { key: 'units', label: 'Units sold', align: 'right' as const, render: (p: any) => <span className="text-ink-muted">{p.units.toLocaleString()}</span> },
          { key: 'revenue', label: 'Revenue', align: 'right' as const, render: (p: any) => <span className="font-semibold text-ink">{formatKES(p.revenue)}</span> },
        ]} />
      )}

      {tab === 'customers' && (
        <DataTable rows={(customersData?.items || [])} columns={[
          { key: 'name', label: 'Customer', render: (c: any) => <span className="font-semibold text-ink">{c.name}</span> },
          { key: 'orders_count', label: 'Orders', align: 'right' as const, render: (c: any) => <span className="text-ink-muted">{c.orders_count}</span> },
          { key: 'spent', label: 'Lifetime spend', align: 'right' as const, render: (c: any) => <span className="font-semibold text-ink">{formatKES(c.spent)}</span> },
          { key: 'tier', label: 'Tier', render: (c: any) => <span className="text-ink-muted">{c.tier}</span> },
        ]} />
      )}

      {tab === 'traffic' && (
        <GlassCard className="p-6">
          <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Visitors and conversion</h2>
          <div className="mt-6 h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={traffic || []} margin={{ left: -16, right: 8 }}>
                <CartesianGrid strokeDasharray="4 4" stroke="rgba(11,11,15,0.06)" vertical={false} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#8d8d9c' }} />
                <YAxis tickFormatter={(v) => `${v / 1000}k`} tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#8d8d9c' }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="visitors" fill="#22d3ee" radius={[8, 8, 0, 0]} maxBarSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      )}
    </div>
  );
}
