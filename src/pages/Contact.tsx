import React, { useState } from 'react';
import { ClockIcon, MailIcon, MapPinIcon, MessageCircleIcon, PhoneIcon, SendIcon } from 'lucide-react';
import { GlassCard, SectionHeading } from '../components/ui/Glass';
import { Reveal } from '../components/ui/Reveal';
import { Breadcrumbs } from '../components/ui/Primitives';
import { Field, Select, TextArea } from '../components/ui/Field';
import { MagneticButton } from '../components/ui/Button';
import { InlineSpinner } from '../components/ui/Feedback';
import { useStore } from '../contexts/StoreContext';

export function Contact() {
  const { toast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('order');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<{name?: string;email?: string;}>({});

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!name.trim()) next.name = 'Tell us who you are';
    if (!email.includes('@')) next.email = 'A valid email lets us reply';
    setErrors(next);
    if (Object.keys(next).length) return;
    setSending(true);
    window.setTimeout(() => {
      setSending(false);
      toast({ title: 'Message sent', description: 'We reply within 4 minutes on average', variant: 'success' });
      setName('');
      setEmail('');
      setMessage('');
    }, 900);
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
      <div className="mt-6">
        <Reveal>
          <SectionHeading eyebrow="Contact" title="Talk to a human" subtitle="7am – 10pm, every day, including public holidays." />
        </Reveal>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <div className="space-y-4">
            {[
            { icon: <MessageCircleIcon className="h-5 w-5 text-emerald2" />, title: 'WhatsApp', body: '+254 700 100 200', note: 'Fastest — avg reply 4 min' },
            { icon: <PhoneIcon className="h-5 w-5 text-electric" />, title: 'Call us', body: '+254 20 765 4321', note: 'Mon–Sun, 7am–10pm' },
            { icon: <MailIcon className="h-5 w-5 text-grape" />, title: 'Email', body: 'hello@delish.co.ke', note: 'Replies within 6 hours' },
            { icon: <MapPinIcon className="h-5 w-5 text-aqua" />, title: 'Showroom', body: 'Riverside Drive 14, Nairobi', note: 'Open Sat 10am–4pm' }].
            map((c) =>
            <GlassCard key={c.title} hover className="flex items-start gap-4 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white shadow-soft">{c.icon}</span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">{c.title}</p>
                  <p className="mt-1 font-display text-[15px] font-semibold text-ink">{c.body}</p>
                  <p className="mt-0.5 text-xs text-ink-muted">{c.note}</p>
                </div>
              </GlassCard>
            )}
            <GlassCard className="flex items-center gap-3 p-5">
              <ClockIcon className="h-4 w-4 text-ink-faint" />
              <p className="text-sm text-ink-muted">Average first response time today: 3 min 40 s</p>
            </GlassCard>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <GlassCard className="p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">Send a message</h2>
            <form onSubmit={submit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Your name" value={name} onChange={setName} required error={errors.name} />
                <Field label="Email" type="email" value={email} onChange={setEmail} required error={errors.email} />
              </div>
              <Select
                label="What is this about?"
                value={topic}
                onChange={setTopic}
                options={[
                { label: 'An existing order', value: 'order' },
                { label: 'Returns or a refund', value: 'return' },
                { label: 'Product question', value: 'product' },
                { label: 'Wholesale or partnership', value: 'wholesale' },
                { label: 'Something else', value: 'other' }]
                } />
              
              <TextArea label="Message" value={message} onChange={setMessage} rows={5} hint="Include your order number if you have one." />
              <MagneticButton type="submit" size="lg" disabled={sending}>
                {sending ? <InlineSpinner /> : <SendIcon className="h-4 w-4" />}
                {sending ? 'Sending…' : 'Send message'}
              </MagneticButton>
            </form>
          </GlassCard>
        </Reveal>
      </div>
    </div>);

}