import React, { useState } from 'react';
import { GlassCard } from '../../components/ui/Glass';
import { Field, Select, Switch } from '../../components/ui/Field';
import { MagneticButton } from '../../components/ui/Button';
import { ConfirmDialog } from '../../components/ui/Overlay';
import { useStore } from '../../contexts/StoreContext';

export function AccountSettings() {
  const { toast } = useStore();
  const [language, setLanguage] = useState('en');
  const [currency, setCurrency] = useState('KES');
  const [kra, setKra] = useState('');
  const [company, setCompany] = useState('');
  const [prefs, setPrefs] = useState({ contrast: false, motion: false, twoFactor: true });
  const [closing, setClosing] = useState(false);

  return (
    <div className="space-y-4">
      <GlassCard className="p-6">
        <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Preferences</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Select
            label="Language"
            value={language}
            onChange={setLanguage}
            options={[
            { label: 'English', value: 'en' },
            { label: 'Kiswahili', value: 'sw' },
            { label: 'Français', value: 'fr' }]
            } />
          
          <Select
            label="Currency"
            value={currency}
            onChange={setCurrency}
            options={[
            { label: 'Kenyan Shilling (KES)', value: 'KES' },
            { label: 'US Dollar (USD)', value: 'USD' },
            { label: 'Euro (EUR)', value: 'EUR' }]
            } />
          
        </div>
      </GlassCard>

      <GlassCard className="p-6">
        <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Accessibility & security</h2>
        <div className="mt-5 space-y-4">
          <Switch checked={prefs.contrast} onChange={(v) => setPrefs((p) => ({ ...p, contrast: v }))} label="High contrast mode" />
          <Switch checked={prefs.motion} onChange={(v) => setPrefs((p) => ({ ...p, motion: v }))} label="Reduce motion and animation" />
          <Switch checked={prefs.twoFactor} onChange={(v) => setPrefs((p) => ({ ...p, twoFactor: v }))} label="Two-factor authentication by SMS" />
        </div>
      </GlassCard>

      <GlassCard className="p-6">
        <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Business invoicing</h2>
        <p className="mt-1.5 text-sm text-ink-muted">Add these once and every invoice is issued with your company details.</p>
        <form
          className="mt-5 grid gap-4 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            toast({ title: 'Invoicing details saved', variant: 'success' });
          }}>
          
          <Field label="Company name" value={company} onChange={setCompany} />
          <Field label="KRA PIN" value={kra} onChange={setKra} placeholder="A00XXXXXXXZ" />
          <div className="sm:col-span-2">
            <MagneticButton type="submit">Save details</MagneticButton>
          </div>
        </form>
      </GlassCard>

      <GlassCard className="border-rose-200/60 p-6">
        <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Close account</h2>
        <p className="mt-1.5 max-w-lg text-sm text-ink-muted">
          Closing your account cancels open orders and forfeits {5124 .toLocaleString()} loyalty points. This cannot be undone.
        </p>
        <MagneticButton variant="danger" size="sm" className="mt-5" onClick={() => setClosing(true)}>
          Close my account
        </MagneticButton>
      </GlassCard>

      <ConfirmDialog
        open={closing}
        onClose={() => setClosing(false)}
        onConfirm={() => toast({ title: 'Request received', description: 'Support will confirm within 24 hours', variant: 'info' })}
        title="Close your Aurea account?"
        message="Open orders are cancelled and loyalty points are forfeited. We keep invoices for 7 years as required by law."
        confirmLabel="Yes, close it"
        destructive />
      
    </div>);

}