import React, { useState } from 'react';
import { ShieldCheckIcon, SmartphoneIcon } from 'lucide-react';
import { AdminHeader } from '../../components/admin/AdminUI';
import { GlassCard } from '../../components/ui/Glass';
import { MagneticButton } from '../../components/ui/Button';
import { Badge, Tabs } from '../../components/ui/Primitives';
import { Checkbox, Field, Select, Switch, TextArea } from '../../components/ui/Field';
import { useStore } from '../../contexts/StoreContext';

const roles = [
{ role: 'Store owner', people: 'Joseph Kamau', access: 'Everything, including billing and payouts' },
{ role: 'Operations', people: 'Alice Ochieng, Peter Njoroge', access: 'Orders, inventory, shipping labels' },
{ role: 'Merchandiser', people: 'Wanjiku Mbugua', access: 'Products, categories, media, content' },
{ role: 'Support', people: 'Kevin Mutua, Faith Chelule', access: 'Orders (read), customers, reviews, returns' }];


export function AdminSettings() {
  const { toast } = useStore();
  const [tab, setTab] = useState('store');
  const [store, setStore] = useState({
    name: 'Aurea',
    email: 'hello@aurea.co.ke',
    phone: '+254 20 765 4321',
    address: 'Riverside Drive 14, Nairobi 00100, Kenya',
    kra: 'P051XXXXXXA',
    about: 'Considered technology, apparel and home goods, delivered across Kenya in 24 hours.'
  });
  const [mpesa, setMpesa] = useState({ shortcode: '174379', paybill: '400200', account: 'AUREA', key: '••••••••••••3f21', env: 'production' });
  const [tax, setTax] = useState({ vat: '16', inclusive: true });
  const [theme, setTheme] = useState({ accent: 'electric', radius: 'large', glass: true });

  const set = (key: keyof typeof store) => (v: string) => setStore((s) => ({ ...s, [key]: v }));

  return (
    <div className="space-y-4">
      <AdminHeader title="Settings" subtitle="Store, payments, taxes, theme and team permissions" />

      <Tabs
        tabs={[
        { id: 'store', label: 'Store' },
        { id: 'payments', label: 'Payments & M-Pesa' },
        { id: 'shipping', label: 'Shipping & tax' },
        { id: 'theme', label: 'Theme' },
        { id: 'team', label: 'Roles & permissions' }]
        }
        active={tab}
        onChange={setTab} />
      

      {tab === 'store' &&
      <GlassCard className="p-6">
          <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Store information</h2>
          <div className="mt-5 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Store name" value={store.name} onChange={set('name')} />
              <Field label="Support email" value={store.email} onChange={set('email')} type="email" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Phone" value={store.phone} onChange={set('phone')} inputMode="tel" />
              <Field label="KRA PIN" value={store.kra} onChange={set('kra')} />
            </div>
            <Field label="Registered address" value={store.address} onChange={set('address')} />
            <TextArea label="Store description" value={store.about} onChange={set('about')} rows={3} />
            <div className="grid gap-4 sm:grid-cols-2">
              <Select
              label="Default currency"
              value="KES"
              onChange={() => undefined}
              options={[
              { label: 'Kenyan Shilling (KES)', value: 'KES' },
              { label: 'US Dollar (USD)', value: 'USD' }]
              } />
            
              <Select
              label="Default language"
              value="en"
              onChange={() => undefined}
              options={[
              { label: 'English', value: 'en' },
              { label: 'Kiswahili', value: 'sw' }]
              } />
            
            </div>
            <MagneticButton size="sm" onClick={() => toast({ title: 'Store settings saved', variant: 'success' })}>
              Save changes
            </MagneticButton>
          </div>
        </GlassCard>
      }

      {tab === 'payments' &&
      <div className="space-y-4">
          <GlassCard className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 font-display text-base font-semibold tracking-[-0.02em] text-ink">
                <SmartphoneIcon className="h-4 w-4 text-emerald2" /> M-Pesa configuration
              </h2>
              <Badge tone="emerald">Connected · Daraja API</Badge>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Business short code" value={mpesa.shortcode} onChange={(v) => setMpesa((m) => ({ ...m, shortcode: v }))} inputMode="numeric" />
              <Field label="Paybill number" value={mpesa.paybill} onChange={(v) => setMpesa((m) => ({ ...m, paybill: v }))} inputMode="numeric" />
              <Field label="Account reference" value={mpesa.account} onChange={(v) => setMpesa((m) => ({ ...m, account: v }))} />
              <Field label="Passkey" value={mpesa.key} onChange={(v) => setMpesa((m) => ({ ...m, key: v }))} />
              <Select
              label="Environment"
              value={mpesa.env}
              onChange={(v) => setMpesa((m) => ({ ...m, env: v }))}
              options={[
              { label: 'Production', value: 'production' },
              { label: 'Sandbox', value: 'sandbox' }]
              } />
            
              <Field label="Callback URL" value="https://api.aurea.co.ke/mpesa/callback" onChange={() => undefined} />
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <MagneticButton size="sm" onClick={() => toast({ title: 'M-Pesa settings saved', variant: 'success' })}>
                Save configuration
              </MagneticButton>
              <MagneticButton variant="glass" size="sm" onClick={() => toast({ title: 'Test STK push sent', description: 'Check the test handset', variant: 'info' })}>
                Send test push
              </MagneticButton>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Other payment methods</h2>
            <div className="mt-5 space-y-4">
              <Switch checked onChange={() => undefined} label="Debit and credit cards (Visa, Mastercard, Amex)" />
              <Switch checked onChange={() => undefined} label="Bank transfer · Equity Bank" />
              <Switch checked onChange={() => undefined} label="Cash on delivery (orders under KSh 50,000)" />
              <Switch checked={false} onChange={() => undefined} label="Buy now, pay later · 4 instalments" />
            </div>
          </GlassCard>
        </div>
      }

      {tab === 'shipping' &&
      <div className="space-y-4">
          <GlassCard className="p-6">
            <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Shipping rates</h2>
            <div className="mt-5 space-y-3">
              {[
            { name: 'Standard · nationwide', price: 'KSh 350', note: 'Free over KSh 20,000' },
            { name: 'Express · Nairobi only', price: 'KSh 900', note: 'Within 4 hours' },
            { name: 'Store pickup', price: 'Free', note: 'Riverside Drive 14 and partner points' }].
            map((r) =>
            <div key={r.name} className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-white/70 bg-white/55 p-4">
                  <div>
                    <p className="text-[13.5px] font-semibold text-ink">{r.name}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">{r.note}</p>
                  </div>
                  <span className="font-display text-[15px] font-semibold text-ink">{r.price}</span>
                </div>
            )}
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Taxes</h2>
            <div className="mt-5 space-y-4">
              <Field label="VAT rate (%)" value={tax.vat} onChange={(v) => setTax((t) => ({ ...t, vat: v }))} inputMode="numeric" />
              <Checkbox checked={tax.inclusive} onChange={(v) => setTax((t) => ({ ...t, inclusive: v }))} label="Display prices inclusive of VAT on the storefront" />
              <MagneticButton size="sm" onClick={() => toast({ title: 'Tax settings saved', variant: 'success' })}>
                Save taxes
              </MagneticButton>
            </div>
          </GlassCard>
        </div>
      }

      {tab === 'theme' &&
      <GlassCard className="p-6">
          <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Theme customisation</h2>
          <div className="mt-5 space-y-5">
            <div>
              <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">Accent colour</p>
              <div className="flex gap-2.5">
                {[
              { id: 'electric', color: '#0a84ff' },
              { id: 'grape', color: '#7c5cff' },
              { id: 'aqua', color: '#22d3ee' },
              { id: 'emerald', color: '#10b981' }].
              map((c) =>
              <button
                key={c.id}
                onClick={() => setTheme((t) => ({ ...t, accent: c.id }))}
                aria-label={`Accent ${c.id}`}
                aria-pressed={theme.accent === c.id}
                className={`h-10 w-10 rounded-full border-2 transition-transform hover:scale-110 ${theme.accent === c.id ? 'border-ink' : 'border-white/80'}`}
                style={{ background: c.color }} />

              )}
              </div>
            </div>
            <Select
            label="Corner radius"
            value={theme.radius}
            onChange={(v) => setTheme((t) => ({ ...t, radius: v }))}
            options={[
            { label: 'Large · 28px (default)', value: 'large' },
            { label: 'Medium · 20px', value: 'medium' },
            { label: 'Small · 12px', value: 'small' }]
            } />
          
            <Switch checked={theme.glass} onChange={(v) => setTheme((t) => ({ ...t, glass: v }))} label="Frosted glass surfaces" />
            <MagneticButton size="sm" onClick={() => toast({ title: 'Theme saved', description: 'Storefront updates immediately', variant: 'success' })}>
              Save theme
            </MagneticButton>
          </div>
        </GlassCard>
      }

      {tab === 'team' &&
      <div className="space-y-4">
          <GlassCard className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 font-display text-base font-semibold tracking-[-0.02em] text-ink">
                <ShieldCheckIcon className="h-4 w-4 text-electric" /> Roles & permissions
              </h2>
              <MagneticButton size="sm" onClick={() => toast({ title: 'Invite sent', description: 'They will receive an email shortly', variant: 'success' })}>
                Invite teammate
              </MagneticButton>
            </div>
            <ul className="mt-5 space-y-3">
              {roles.map((r) =>
            <li key={r.role} className="rounded-3xl border border-white/70 bg-white/55 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-[13.5px] font-semibold text-ink">{r.role}</p>
                      <p className="mt-0.5 text-xs text-ink-muted">{r.people}</p>
                    </div>
                    <Badge tone="neutral">{r.access}</Badge>
                  </div>
                </li>
            )}
            </ul>
          </GlassCard>

          <GlassCard className="p-6">
            <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Email templates</h2>
            <ul className="mt-4 divide-y divide-black/5">
              {['Order confirmation', 'Payment received', 'Shipped notification', 'Delivery confirmation', 'Return approved', 'Abandoned bag reminder'].map((t) =>
            <li key={t} className="flex items-center justify-between gap-3 py-3.5">
                  <p className="text-[13.5px] font-medium text-ink">{t}</p>
                  <button onClick={() => toast({ title: 'Editing template', description: t, variant: 'info' })} className="text-[12px] font-semibold text-electric hover:underline">
                    Edit
                  </button>
                </li>
            )}
            </ul>
          </GlassCard>
        </div>
      }
    </div>);

}