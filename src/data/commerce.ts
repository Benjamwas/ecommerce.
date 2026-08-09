import { Customer, Discount, Order, Review } from '../types';
import { productImages as IMG } from './products';

export const orders: Order[] = [
{
  id: 'ORD-48120',
  customer: 'Amina Wanjiru',
  email: 'amina.w@example.com',
  date: '2026-08-04',
  total: 55499,
  items: [
  { name: 'Halo Studio Headphones', qty: 1, price: 42500, image: IMG.headphones },
  { name: 'Lumen Glow Serum', qty: 2, price: 4500, image: IMG.skincare }],

  stage: 'Out for Delivery',
  payment: 'M-Pesa',
  paymentStatus: 'paid',
  tracking: 'AX7729KE',
  eta: 'Today, by 6:00 PM',
  address: 'Riverside Drive 14, Nairobi'
},
{
  id: 'ORD-48119',
  customer: 'Brian Otieno',
  email: 'brian.o@example.com',
  date: '2026-08-03',
  total: 164999,
  items: [{ name: 'Aurora Pro Titanium', qty: 1, price: 164999, image: IMG.phone }],
  stage: 'Shipped',
  payment: 'Credit Card',
  paymentStatus: 'paid',
  tracking: 'AX7715KE',
  eta: 'Fri, 7 Aug',
  address: 'Nyali Estate 8, Mombasa'
},
{
  id: 'ORD-48117',
  customer: 'Cynthia Kilonzo',
  email: 'cynthia.k@example.com',
  date: '2026-08-03',
  total: 28899,
  items: [
  { name: 'Drift Runner', qty: 1, price: 12999, image: IMG.sneaker },
  { name: 'Form Tote', qty: 1, price: 15900, image: IMG.bag }],

  stage: 'Packed',
  payment: 'M-Pesa',
  paymentStatus: 'paid',
  tracking: 'AX7702KE',
  eta: 'Sat, 8 Aug',
  address: 'Milimani Road 22, Kisumu'
},
{
  id: 'ORD-48112',
  customer: 'David Mwangi',
  email: 'david.m@example.com',
  date: '2026-08-02',
  total: 128000,
  items: [{ name: 'Vista Mirrorless', qty: 1, price: 128000, image: IMG.camera }],
  stage: 'Processing',
  payment: 'Bank Transfer',
  paymentStatus: 'pending',
  tracking: '—',
  eta: 'Mon, 10 Aug',
  address: 'Karen Ridge 3, Nairobi'
},
{
  id: 'ORD-48108',
  customer: 'Esther Njeri',
  email: 'esther.n@example.com',
  date: '2026-08-01',
  total: 8900,
  items: [{ name: 'Meridian Sunglasses', qty: 1, price: 8900, image: IMG.sunglasses }],
  stage: 'Delivered',
  payment: 'M-Pesa',
  paymentStatus: 'paid',
  tracking: 'AX7688KE',
  eta: 'Delivered 3 Aug',
  address: 'Ngong Road 91, Nairobi'
},
{
  id: 'ORD-48101',
  customer: 'Faisal Ahmed',
  email: 'faisal.a@example.com',
  date: '2026-07-31',
  total: 15900,
  items: [{ name: 'Atlas Tech Bomber', qty: 1, price: 15900, image: IMG.jacket }],
  stage: 'Delivered',
  payment: 'Cash on Delivery',
  paymentStatus: 'paid',
  tracking: 'AX7671KE',
  eta: 'Delivered 2 Aug',
  address: 'Links Road 5, Mombasa'
},
{
  id: 'ORD-48096',
  customer: 'Grace Chebet',
  email: 'grace.c@example.com',
  date: '2026-07-30',
  total: 38999,
  items: [{ name: 'Pulse Active Watch', qty: 1, price: 38999, image: IMG.watch }],
  stage: 'Order Received',
  payment: 'M-Pesa',
  paymentStatus: 'failed',
  tracking: '—',
  eta: 'Awaiting payment',
  address: 'Eldoret Town 44, Eldoret'
}];


export const customers: Customer[] = [
{ id: 'u1', name: 'Amina Wanjiru', email: 'amina.w@example.com', phone: '+254 712 004 118', initials: 'AW', orders: 24, spent: 512400, loyalty: 5124, joined: '2024-03-12', city: 'Nairobi', tier: 'Platinum' },
{ id: 'u2', name: 'Brian Otieno', email: 'brian.o@example.com', phone: '+254 733 881 220', initials: 'BO', orders: 11, spent: 318900, loyalty: 3189, joined: '2024-11-02', city: 'Mombasa', tier: 'Gold' },
{ id: 'u3', name: 'Cynthia Kilonzo', email: 'cynthia.k@example.com', phone: '+254 720 445 019', initials: 'CK', orders: 8, spent: 142300, loyalty: 1423, joined: '2025-01-24', city: 'Kisumu', tier: 'Silver' },
{ id: 'u4', name: 'David Mwangi', email: 'david.m@example.com', phone: '+254 701 332 665', initials: 'DM', orders: 5, spent: 289000, loyalty: 2890, joined: '2025-06-08', city: 'Nairobi', tier: 'Gold' },
{ id: 'u5', name: 'Esther Njeri', email: 'esther.n@example.com', phone: '+254 745 990 112', initials: 'EN', orders: 3, spent: 32400, loyalty: 324, joined: '2026-02-19', city: 'Nairobi', tier: 'Bronze' },
{ id: 'u6', name: 'Faisal Ahmed', email: 'faisal.a@example.com', phone: '+254 799 220 441', initials: 'FA', orders: 6, spent: 96500, loyalty: 965, joined: '2025-09-30', city: 'Mombasa', tier: 'Silver' }];


export const discounts: Discount[] = [
{ id: 'd1', code: 'MPESA10', type: 'Percentage', value: '10% off', used: 1842, limit: 5000, expires: '2026-09-30', status: 'active', scope: 'M-Pesa payments' },
{ id: 'd2', code: 'FLASH48', type: 'Flash sale', value: '25% off', used: 612, limit: 800, expires: '2026-08-07', status: 'active', scope: 'Electronics' },
{ id: 'd3', code: 'WELCOME2K', type: 'Fixed', value: 'KSh 2,000 off', used: 3210, limit: 10000, expires: '2026-12-31', status: 'active', scope: 'First order' },
{ id: 'd4', code: 'CARRYKIT', type: 'Bundle', value: 'Bundle price', used: 145, limit: 500, expires: '2026-10-15', status: 'scheduled', scope: 'Daily Carry Kit' },
{ id: 'd5', code: 'FRIEND500', type: 'Referral', value: 'KSh 500 credit', used: 902, limit: 2000, expires: '2026-11-01', status: 'active', scope: 'Referrals' },
{ id: 'd6', code: 'MADARAKA', type: 'Percentage', value: '15% off', used: 4120, limit: 4120, expires: '2026-06-05', status: 'expired', scope: 'Storewide' }];


export const reviews: Review[] = [
{ id: 'r1', product: 'Aurora Pro Titanium', author: 'Amina Wanjiru', avatarInitials: 'AW', rating: 5, title: 'Camera is unreal', body: 'Night shots at the coast came out cleaner than my old mirrorless. Battery easily lasts a full day of shooting.', date: '2026-08-02', status: 'approved', pinned: true },
{ id: 'r2', product: 'Halo Studio Headphones', author: 'Brian Otieno', avatarInitials: 'BO', rating: 5, title: 'Silence on the matatu', body: 'Noise cancelling handles traffic noise completely. Cushions stay comfortable through a full workday.', date: '2026-07-30', status: 'approved' },
{ id: 'r3', product: 'Drift Runner', author: 'Cynthia Kilonzo', avatarInitials: 'CK', rating: 4, title: 'Great for long runs', body: 'Fits true to size and the cushioning holds up. Wish the laces were a touch longer.', date: '2026-07-28', status: 'approved', reply: 'Thanks Cynthia — longer laces ship with the next batch.' },
{ id: 'r4', product: 'Lumen Glow Serum', author: 'Esther Njeri', avatarInitials: 'EN', rating: 5, title: 'Skin barrier saved', body: 'Four weeks in and the redness on my cheeks is basically gone. No pilling under sunscreen.', date: '2026-07-26', status: 'pending' },
{ id: 'r5', product: 'Form Tote', author: 'David Mwangi', avatarInitials: 'DM', rating: 2, title: 'Smaller than expected', body: 'The laptop sleeve is tight on a 16 inch machine. Leather quality is excellent though.', date: '2026-07-21', status: 'pending' },
{ id: 'r6', product: 'Meridian Sunglasses', author: 'Faisal Ahmed', avatarInitials: 'FA', rating: 5, title: 'Weightless', body: 'Forget they are on your face. Polarisation is perfect for driving.', date: '2026-07-18', status: 'approved' }];


export const notifications = [
{ id: 'n1', title: 'Order ORD-48120 out for delivery', body: 'Rider assigned · ETA today 6:00 PM', time: '12m ago', kind: 'order' as const, unread: true },
{ id: 'n2', title: 'Low stock: Halo Studio Headphones', body: 'Only 8 units left across 2 warehouses', time: '1h ago', kind: 'inventory' as const, unread: true },
{ id: 'n3', title: 'M-Pesa payout settled', body: 'KSh 1,284,900 deposited to Business account', time: '3h ago', kind: 'payment' as const, unread: false },
{ id: 'n4', title: 'FLASH48 campaign is 76% redeemed', body: '612 of 800 codes used · ends in 2 days', time: '5h ago', kind: 'promo' as const, unread: false },
{ id: 'n5', title: '2 reviews awaiting moderation', body: 'Lumen Glow Serum, Form Tote', time: 'Yesterday', kind: 'review' as const, unread: false }];