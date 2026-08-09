import React, { useState } from 'react';
import { MessageCircleIcon, PhoneIcon, SendIcon } from 'lucide-react';
import { GlassCard } from '../../components/ui/Glass';
import { MagneticButton } from '../../components/ui/Button';
import { Accordion, Badge } from '../../components/ui/Primitives';
import { Field, Select, TextArea } from '../../components/ui/Field';
import { useStore } from '../../contexts/StoreContext';

const tickets = [
{ id: 'TCK-9921', subject: 'Rider could not find the gate', status: 'Resolved', updated: '2 Aug', tone: 'emerald' as const },
{ id: 'TCK-9903', subject: 'Warranty claim for Pulse Active Watch', status: 'Awaiting your reply', updated: '4 Aug', tone: 'amber' as const }];


const faqs = [
{ q: 'How do I change a delivery address after ordering?', a: 'Message support before the order is marked Shipped and we will reroute it at no cost. After that we redirect the rider where possible.' },
{ q: 'My M-Pesa payment says pending', a: 'Safaricom occasionally delays the callback. If the money left your account and the order is still pending after 10 minutes, send us the M-Pesa code and we confirm manually.' },
{ q: 'Can I get an invoice with my company details?', a: 'Yes. Add your KRA PIN and company name in Settings and every future invoice is issued with them.' }];


export function AccountSupport() {
  const { toast } = useStore();
  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('order');
  const [body, setBody] = useState('');

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <GlassCard hover className="flex items-start gap-4 p-5">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-soft">
            <MessageCircleIcon className="h-4 w-4 text-emerald2" />
          </span>
          <div>
            <p className="text-[14px] font-semibold text-ink">WhatsApp support</p>
            <p className="mt-0.5 text-xs text-ink-muted">+254 700 100 200 · avg reply 4 min</p>
          </div>
        </GlassCard>
        <GlassCard hover className="flex items-start gap-4 p-5">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-soft">
            <PhoneIcon className="h-4 w-4 text-electric" />
          </span>
          <div>
            <p className="text-[14px] font-semibold text-ink">Call us</p>
            <p className="mt-0.5 text-xs text-ink-muted">+254 20 765 4321 · 7am–10pm daily</p>
          </div>
        </GlassCard>
      </div>

      <GlassCard className="p-6">
        <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Your tickets</h2>
        <ul className="mt-4 divide-y divide-black/5">
          {tickets.map((t) =>
          <li key={t.id} className="flex flex-wrap items-center gap-3 py-3.5">
              <div className="min-w-0 flex-1">
                <p className="text-[13.5px] font-semibold text-ink">{t.subject}</p>
                <p className="text-[11px] text-ink-faint">
                  {t.id} · updated {t.updated}
                </p>
              </div>
              <Badge tone={t.tone}>{t.status}</Badge>
            </li>
          )}
        </ul>
      </GlassCard>

      <GlassCard className="p-6">
        <h2 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">Open a new ticket</h2>
        <form
          className="mt-5 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            toast({ title: 'Ticket created', description: 'TCK-9925 · we reply within an hour', variant: 'success' });
            setSubject('');
            setBody('');
          }}>
          
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Subject" value={subject} onChange={setSubject} required />
            <Select
              label="Topic"
              value={topic}
              onChange={setTopic}
              options={[
              { label: 'An order', value: 'order' },
              { label: 'Payment', value: 'payment' },
              { label: 'Warranty', value: 'warranty' },
              { label: 'Account', value: 'account' }]
              } />
            
          </div>
          <TextArea label="Describe the issue" value={body} onChange={setBody} rows={4} />
          <MagneticButton type="submit">
            <SendIcon className="h-4 w-4" /> Submit ticket
          </MagneticButton>
        </form>
      </GlassCard>

      <GlassCard className="px-6 py-2">
        <Accordion items={faqs} />
      </GlassCard>
    </div>);

}