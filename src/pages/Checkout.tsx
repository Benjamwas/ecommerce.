import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  MapPinIcon,
  PackageIcon,
  ShoppingBagIcon,
  StoreIcon,
  TruckIcon,
  XIcon } from
'lucide-react';
import { useStore } from '../contexts/StoreContext';
import { formatKES } from '../utils/format';
import { GlassCard } from '../components/ui/Glass';
import { MagneticButton } from '../components/ui/Button';
import { Badge, Breadcrumbs } from '../components/ui/Primitives';
import { Checkbox, Field, RadioCard, Select } from '../components/ui/Field';
import { EmptyState, InlineSpinner } from '../components/ui/Feedback';
import { OrderSummary } from '../components/checkout/OrderSummary';
import { PaymentMethod, PaymentStep } from '../components/checkout/PaymentStep';
import { cn } from '../utils/format';

type Step = 0 | 1 | 2 | 3;
type Outcome = 'success' | 'failed';

const steps = ['Shipping', 'Delivery', 'Payment', 'Confirmation'];

const savedAddresses = [
{ id: 'a1', label: 'Home', line: 'Riverside Drive 14, Apt 7B, Nairobi 00100', phone: '+254 712 004 118', primary: true },
{ id: 'a2', label: 'Office', line: 'Aurea HQ, Westlands Square, Nairobi 00606', phone: '+254 733 881 220', primary: false }];


export function Checkout() {
  const { cart, totals, clearCart, shippingMethod, setShippingMethod, toast } = useStore();
  const [step, setStep] = useState<Step>(0);
  const [guest, setGuest] = useState(true);
  const [addressId, setAddressId] = useState('a1');
  const [newAddress, setNewAddress] = useState(false);
  const [method, setMethod] = useState<PaymentMethod>('mpesa');
  const [phone, setPhone] = useState('0712 004 118');
  const [processing, setProcessing] = useState(false);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [form, setForm] = useState({ name: 'Amina Wanjiru', email: 'amina.w@example.com', tel: '0712 004 118', street: '', city: 'Nairobi', notes: '' });
  const [terms, setTerms] = useState(true);

  const setField = (key: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [key]: v }));

  const pay = () => {
    setProcessing(true);
    window.setTimeout(() => {
      const ok = method !== 'bank' ? true : Math.random() > 0.3;
      setProcessing(false);
      setOutcome(ok ? 'success' : 'failed');
      setStep(3);
      if (ok) {
        toast({ title: 'Payment received', description: 'Order ORD-48121 confirmed', variant: 'success' });
        clearCart();
      } else {
        toast({ title: 'Payment failed', description: 'No funds were taken', variant: 'error' });
      }
    }, 1900);
  };

  if (cart.length === 0 && step !== 3) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
        <EmptyState
          icon={<ShoppingBagIcon className="h-6 w-6" />}
          title="Your bag is empty"
          description="Add a product before heading to checkout."
          action={
          <MagneticButton to="/shop" size="sm">
              Browse the shop
            </MagneticButton>
          } />
        
      </div>);

  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Bag', to: '/cart' }, { label: 'Checkout' }]} />

      {/* Stepper */}
      <nav aria-label="Checkout progress" className="mt-6">
        <ol className="glass glass-sheen flex items-center gap-1 overflow-x-auto rounded-3xl p-2">
          {steps.map((label, i) => {
            const state = i < step ? 'done' : i === step ? 'current' : 'todo';
            return (
              <li key={label} className="flex flex-1 items-center gap-2">
                <div
                  className={cn(
                    'flex min-w-0 flex-1 items-center gap-2.5 rounded-2xl px-3 py-2.5 transition-colors duration-300',
                    state === 'current' && 'bg-white shadow-soft'
                  )}>
                  
                  <span
                    className={cn(
                      'flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold transition',
                      state === 'done' ? 'bg-emerald2 text-white' : state === 'current' ? 'bg-ink text-white' : 'bg-black/[0.07] text-ink-faint'
                    )}>
                    
                    {state === 'done' ? <CheckIcon className="h-3.5 w-3.5" strokeWidth={3} /> : i + 1}
                  </span>
                  <span className={cn('truncate text-[13px] font-medium', state === 'todo' ? 'text-ink-faint' : 'text-ink')}>{label}</span>
                </div>
              </li>);

          })}
        </ol>
      </nav>

      <div className="mt-6 grid gap-4 lg:grid-cols-[1.5fr_1fr] lg:items-start">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 24, filter: 'blur(8px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, x: -24, filter: 'blur(6px)' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
            
            {step === 0 &&
            <GlassCard className="p-6 sm:p-8">
                <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">Where should we deliver?</h2>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <RadioCard selected={guest} onSelect={() => setGuest(true)} title="Guest checkout" description="No account needed. Track by order number." />
                  <RadioCard selected={!guest} onSelect={() => setGuest(false)} title="Sign in" description="Use saved addresses and earn loyalty points." />
                </div>

                <div className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Full name" value={form.name} onChange={setField('name')} required />
                    <Field label="Email" type="email" value={form.email} onChange={setField('email')} required />
                  </div>
                  <Field label="Phone number" value={form.tel} onChange={setField('tel')} inputMode="tel" required hint="Used for delivery updates and M-Pesa" />
                </div>

                <div className="mt-7">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">Saved addresses</h3>
                    <button onClick={() => setNewAddress((v) => !v)} className="text-xs font-semibold text-electric hover:underline">
                      {newAddress ? 'Use a saved address' : '+ Add new address'}
                    </button>
                  </div>

                  {!newAddress ?
                <div className="mt-3 space-y-3">
                      {savedAddresses.map((a) =>
                  <RadioCard
                    key={a.id}
                    selected={addressId === a.id}
                    onSelect={() => setAddressId(a.id)}
                    title={`${a.label}${a.primary ? ' · default' : ''}`}
                    description={`${a.line} · ${a.phone}`}
                    icon={<MapPinIcon className="h-5 w-5 text-electric" />} />

                  )}
                    </div> :

                <div className="mt-3 space-y-4">
                      <Field label="Street address" value={form.street} onChange={setField('street')} required />
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Select
                      label="City"
                      value={form.city}
                      onChange={setField('city')}
                      options={['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret'].map((c) => ({ label: c, value: c }))} />
                    
                        <Field label="Delivery notes" value={form.notes} onChange={setField('notes')} placeholder="Gate code, landmark…" />
                      </div>
                    </div>
                }
                </div>

                <div className="mt-8 flex justify-end">
                  <MagneticButton size="lg" onClick={() => setStep(1)}>
                    Continue to delivery <ArrowRightIcon className="h-4 w-4" />
                  </MagneticButton>
                </div>
              </GlassCard>
            }

            {step === 1 &&
            <GlassCard className="p-6 sm:p-8">
                <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">How fast do you need it?</h2>
                <div className="mt-5 space-y-3">
                  <RadioCard
                  selected={shippingMethod === 'standard'}
                  onSelect={() => setShippingMethod('standard')}
                  title="Standard delivery · KSh 350"
                  description="Same-day inside Nairobi for orders before 1pm, 24 hours to major towns."
                  icon={<TruckIcon className="h-5 w-5 text-electric" />} />
                
                  <RadioCard
                  selected={shippingMethod === 'express'}
                  onSelect={() => setShippingMethod('express')}
                  title="Express delivery · KSh 900"
                  description="Within 4 hours in Nairobi, named rider, live tracking."
                  icon={<ClockIcon className="h-5 w-5 text-grape" />}
                  right={<Badge tone="purple">Fastest</Badge>} />
                
                  <RadioCard
                  selected={shippingMethod === 'pickup'}
                  onSelect={() => setShippingMethod('pickup')}
                  title="Store pickup · Free"
                  description="Collect at Riverside Drive 14 or any Aurea partner point, 9am–6pm."
                  icon={<StoreIcon className="h-5 w-5 text-emerald2" />}
                  right={<Badge tone="emerald">Free</Badge>} />
                
                </div>

                <div className="mt-6 rounded-3xl border border-white/70 bg-white/55 p-5">
                  <p className="flex items-center gap-2 text-[13px] font-semibold text-ink">
                    <PackageIcon className="h-4 w-4 text-ink-muted" /> Estimated arrival
                  </p>
                  <p className="mt-1.5 text-sm text-ink-muted">
                    {shippingMethod === 'express' ? 'Today, within 4 hours' : shippingMethod === 'pickup' ? 'Ready to collect in 2 hours' : 'Tomorrow, 6 Aug, by 6:00 PM'}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap justify-between gap-3">
                  <MagneticButton variant="glass" size="lg" onClick={() => setStep(0)}>
                    <ArrowLeftIcon className="h-4 w-4" /> Back
                  </MagneticButton>
                  <MagneticButton size="lg" onClick={() => setStep(2)}>
                    Continue to payment <ArrowRightIcon className="h-4 w-4" />
                  </MagneticButton>
                </div>
              </GlassCard>
            }

            {step === 2 &&
            <GlassCard className="p-6 sm:p-8">
                <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">How would you like to pay?</h2>
                <p className="mt-1.5 text-sm text-ink-muted">M-Pesa is the fastest and unlocks an extra 10% off.</p>

                <div className="mt-6">
                  <PaymentStep method={method} onMethodChange={setMethod} phone={phone} onPhoneChange={setPhone} />
                </div>

                <div className="mt-6">
                  <Checkbox
                  checked={terms}
                  onChange={setTerms}
                  label={
                  <span>
                        I agree to the <span className="font-semibold text-ink">terms of sale</span> and the 30-day returns policy.
                      </span>
                  } />
                
                </div>

                <div className="mt-8 flex flex-wrap justify-between gap-3">
                  <MagneticButton variant="glass" size="lg" onClick={() => setStep(1)}>
                    <ArrowLeftIcon className="h-4 w-4" /> Back
                  </MagneticButton>
                  <MagneticButton size="lg" disabled={!terms || processing} onClick={pay}>
                    {processing ? <InlineSpinner /> : null}
                    {processing ? 'Confirming payment…' : `Pay ${formatKES(totals.total)}`}
                  </MagneticButton>
                </div>
              </GlassCard>
            }

            {step === 3 && outcome === 'success' &&
            <GlassCard className="p-8 text-center sm:p-12">
                <motion.span
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald2 text-white shadow-lift">
                
                  <CheckIcon className="h-7 w-7" strokeWidth={3} />
                </motion.span>
                <h2 className="mt-6 font-display text-2xl font-semibold tracking-[-0.03em] text-ink">Payment confirmed</h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
                  Order <span className="font-semibold text-ink">ORD-48121</span> is paid via{' '}
                  {method === 'mpesa' ? 'M-Pesa' : method === 'card' ? 'card' : method === 'bank' ? 'bank transfer' : 'cash on delivery'}. A
                  receipt is on its way to your email and SMS.
                </p>
                <div className="mx-auto mt-7 grid max-w-md gap-3 sm:grid-cols-3">
                  {[
                { k: 'Tracking', v: 'AX7731KE' },
                { k: 'Arrives', v: 'Tomorrow, 6 Aug' },
                { k: 'Paid', v: formatKES(totals.total || 55499) }].
                map((s) =>
                <div key={s.k} className="rounded-2xl border border-white/70 bg-white/60 p-3.5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint">{s.k}</p>
                      <p className="mt-1 text-[13px] font-semibold text-ink">{s.v}</p>
                    </div>
                )}
                </div>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <MagneticButton to="/track" size="lg">
                    Track this order
                  </MagneticButton>
                  <MagneticButton to="/shop" variant="glass" size="lg">
                    Keep shopping
                  </MagneticButton>
                </div>
              </GlassCard>
            }

            {step === 3 && outcome === 'failed' &&
            <GlassCard className="p-8 text-center sm:p-12">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-500 text-white shadow-lift">
                  <XIcon className="h-7 w-7" strokeWidth={3} />
                </span>
                <h2 className="mt-6 font-display text-2xl font-semibold tracking-[-0.03em] text-ink">Payment did not go through</h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
                  The transfer was declined by the bank and nothing was taken from your account. Your bag is still saved — try
                  M-Pesa for an instant confirmation.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <MagneticButton
                  size="lg"
                  onClick={() => {
                    setOutcome(null);
                    setMethod('mpesa');
                    setStep(2);
                  }}>
                  
                    Try M-Pesa instead
                  </MagneticButton>
                  <MagneticButton variant="glass" size="lg" onClick={() => setStep(2)}>
                    Change payment method
                  </MagneticButton>
                </div>
                <p className="mt-6 text-xs text-ink-faint">
                  Need help?{' '}
                  <Link to="/contact" className="font-semibold text-electric hover:underline">
                    Talk to support
                  </Link>
                </p>
              </GlassCard>
            }
          </motion.div>
        </AnimatePresence>

        {step !== 3 &&
        <div className="lg:sticky lg:top-28">
            <OrderSummary />
          </div>
        }
      </div>
    </div>);

}