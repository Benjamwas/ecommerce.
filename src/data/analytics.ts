export const monthlyRevenue = [
{ month: 'Sep', revenue: 4120000, orders: 1180 },
{ month: 'Oct', revenue: 4680000, orders: 1310 },
{ month: 'Nov', revenue: 6240000, orders: 1820 },
{ month: 'Dec', revenue: 8410000, orders: 2440 },
{ month: 'Jan', revenue: 5180000, orders: 1490 },
{ month: 'Feb', revenue: 5620000, orders: 1580 },
{ month: 'Mar', revenue: 6010000, orders: 1690 },
{ month: 'Apr', revenue: 6480000, orders: 1810 },
{ month: 'May', revenue: 7120000, orders: 1980 },
{ month: 'Jun', revenue: 7690000, orders: 2140 },
{ month: 'Jul', revenue: 8320000, orders: 2310 },
{ month: 'Aug', revenue: 9140000, orders: 2520 }];


export const weeklyTraffic = [
{ day: 'Mon', visitors: 12400, conversion: 3.1 },
{ day: 'Tue', visitors: 13820, conversion: 3.4 },
{ day: 'Wed', visitors: 15210, conversion: 3.8 },
{ day: 'Thu', visitors: 14680, conversion: 3.6 },
{ day: 'Fri', visitors: 18940, conversion: 4.5 },
{ day: 'Sat', visitors: 21260, conversion: 4.9 },
{ day: 'Sun', visitors: 17330, conversion: 4.1 }];


export const channelSplit = [
{ name: 'M-Pesa', value: 62, color: '#10b981' },
{ name: 'Card', value: 24, color: '#0a84ff' },
{ name: 'Bank', value: 9, color: '#7c5cff' },
{ name: 'Cash', value: 5, color: '#22d3ee' }];


export const topProducts = [
{ name: 'Lumen Glow Serum', units: 5210, revenue: 23445000, trend: 18 },
{ name: 'Drift Runner', units: 3120, revenue: 40548000, trend: 12 },
{ name: 'Halo Studio Headphones', units: 2410, revenue: 102425000, trend: 9 },
{ name: 'Aurora Pro Titanium', units: 1842, revenue: 303927000, trend: 24 },
{ name: 'Pulse Active Watch', units: 1180, revenue: 46018000, trend: -4 }];


export const warehouses = [
{ name: 'Nairobi · Industrial Area', units: 4820, capacity: 6000, status: 'Healthy' },
{ name: 'Mombasa · Port Reitz', units: 2140, capacity: 3000, status: 'Healthy' },
{ name: 'Kisumu · Kondele', units: 640, capacity: 2000, status: 'Understocked' }];


export const inventoryHistory = [
{ id: 'h1', date: '2026-08-05', product: 'Halo Studio Headphones', change: -12, reason: 'Sales', by: 'System' },
{ id: 'h2', date: '2026-08-04', product: 'Lumen Glow Serum', change: +300, reason: 'Purchase order PO-2291', by: 'J. Kamau' },
{ id: 'h3', date: '2026-08-04', product: 'Pulse Active Watch', change: -6, reason: 'Sales', by: 'System' },
{ id: 'h4', date: '2026-08-03', product: 'Drift Runner', change: -24, reason: 'Sales', by: 'System' },
{ id: 'h5', date: '2026-08-02', product: 'Soft Glow Lamp', change: -3, reason: 'Damaged in transit', by: 'A. Ochieng' }];


export const mediaLibrary = [
{ id: 'm1', name: 'aurora-hero-loop.mp4', type: 'video' as const, size: '18.4 MB', folder: 'Hero backgrounds', status: 'Compressed' },
{ id: 'm2', name: 'aurora-pro-front.jpg', type: 'image' as const, size: '2.1 MB', folder: 'Products', status: 'Compressed' },
{ id: 'm3', name: 'halo-studio-lifestyle.jpg', type: 'image' as const, size: '3.4 MB', folder: 'Products', status: 'Compressed' },
{ id: 'm4', name: 'flash-sale-banner.png', type: 'image' as const, size: '1.2 MB', folder: 'Promotions', status: 'Processing' },
{ id: 'm5', name: 'drift-runner-360.mp4', type: 'video' as const, size: '26.8 MB', folder: 'Products', status: 'Processing' },
{ id: 'm6', name: 'lumen-collection.jpg', type: 'image' as const, size: '2.8 MB', folder: 'Collections', status: 'Compressed' }];