import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { MobileTabBar } from './MobileTabBar';
import { SearchOverlay } from './SearchOverlay';
import { CartDrawer } from './CartDrawer';

export function StoreLayout() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Navbar />
      <main id="main" className="flex-1 pt-24 sm:pt-28">
        <Outlet />
      </main>
      <Footer />
      <MobileTabBar />
      <SearchOverlay />
      <CartDrawer />
    </div>);

}