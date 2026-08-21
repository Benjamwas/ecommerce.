import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BanknoteIcon, BuildingIcon, CreditCardIcon, SmartphoneIcon, TruckIcon } from 'lucide-react';
import { Field } from '../ui/Field';
import { RadioCard } from '../ui/Field';
import { Badge } from '../ui/Primitives';
import { GlassCard } from '../ui/Glass';

export type PaymentMethod = 'mpesa' | 'card' | 'bank' | 'cod';

const methods: {id: PaymentMethod;title: string;description: string;icon: React.ReactNode;primary?: boolean;}[] = [
{
  id: 'mpesa',
  title: 'M-Pesa',
  description: 'We push a payment request to your phone. Enter your PIN and the order confirms instantly.',
  icon: <SmartphoneIcon className="h-5 w-5 text-emerald2" />,
  primary: true
},
{
  id: 'card',
  title: 'Debit or credit card',
  description: 'Visa, Mastercard and Amex. 3-D Secure verification applies.',
  icon: <CreditCardIcon className="h-5 w-5 text-electric" />
},
{
  id: 'bank',
  title: 'Bank transfer',
  description: 'Pay from any Kenyan bank. Orders ship once funds clear, usually within 2 hours.',
  icon: <BuildingIcon className="h-5 w-5 text-grape" />
},
{
  id: 'cod',
  title: 'Cash on delivery',
  description: 'Pay the rider in cash. Available in Nairobi, Mombasa and Kisumu on orders under KSh 50,000.',
  icon: <BanknoteIcon className="h-5 w-5 text-ink-muted" />
}];


export function PaymentStep({
  method,
  onMethodChange,
  phone,
  onPhoneChange





}: {method: PaymentMethod;onMethodChange: (m: PaymentMethod) => void;phone: string;onPhoneChange: (v: string) => void;}) {
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [cardName, setCardName] = useState('');

  return (
    <div className="space-y-3" role="radiogroup" aria-label="Payment method">
      {methods.map((m) =>
      <div key={m.id}>
          <RadioCard
          selected={method === m.id}
          onSelect={() => onMethodChange(m.id)}
          title={m.title}
          description={m.description}
          icon={m.icon}
          right={m.primary ? <Badge tone="emerald">Recommended</Badge> : undefined} />
        

          {method === 'mpesa' && m.id === 'mpesa' &&
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="overflow-hidden">
              <GlassCard className="mt-3 space-y-4 p-5">
                <Field
              label="M-Pesa phone number"
              value={phone}
              onChange={onPhoneChange}
              inputMode="tel"
              placeholder="0712 000 000"
              hint="A payment prompt is sent to this number. Standard Safaricom rates apply."
              icon={<SmartphoneIcon className="h-4 w-4" />} />
            
                <div className="rounded-2xl bg-emerald2/8 p-4 text-[13px] leading-relaxed text-[#07845c]">
                  Pay with M-Pesa and the MPESA10 code takes another 10% off automatically. Payment is confirmed in about 8
                  seconds.
                </div>
              </GlassCard>
            </motion.div>
        }

          {method === 'card' && m.id === 'card' &&
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="overflow-hidden">
              <GlassCard className="mt-3 space-y-4 p-5">
                <Field label="Card number" value={cardNumber} onChange={setCardNumber} inputMode="numeric" placeholder="4242 4242 4242 4242" />
                <div className="grid gap-4 sm:grid-cols-3">
                  <Field label="Expiry" value={expiry} onChange={setExpiry} placeholder="MM/YY" />
                  <Field label="CVC" value={cvc} onChange={setCvc} inputMode="numeric" placeholder="123" />
                  <Field label="Name on card" value={cardName} onChange={setCardName} className="sm:col-span-1" />
                </div>
              </GlassCard>
            </motion.div>
        }

          {method === 'bank' && m.id === 'bank' &&
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="overflow-hidden">
              <GlassCard className="mt-3 p-5">
                <dl className="grid gap-3 sm:grid-cols-2">
                  {[
              ['Bank', 'Equity Bank Kenya'],
              ['Account name', 'Delish Commerce Ltd'],
              ['Account number', '0170 2745 8891'],
              ['Branch / Swift', 'Westlands · EQBLKENA']].
              map(([k, v]) =>
              <div key={k}>
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-faint">{k}</dt>
                      <dd className="mt-0.5 text-sm font-medium text-ink">{v}</dd>
                    </div>
              )}
                </dl>
                <p className="mt-4 text-xs text-ink-muted">Use your order number as the transfer reference so we can match it instantly.</p>
              </GlassCard>
            </motion.div>
        }

          {method === 'cod' && m.id === 'cod' &&
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="overflow-hidden">
              <GlassCard className="mt-3 flex items-start gap-3 p-5">
                <TruckIcon className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted" />
                <p className="text-[13px] leading-relaxed text-ink-muted">
                  The rider carries a card reader as backup. A KSh 200 handling fee applies to cash orders and is added at
                  delivery.
                </p>
              </GlassCard>
            </motion.div>
        }
        </div>
      )}
    </div>);

}