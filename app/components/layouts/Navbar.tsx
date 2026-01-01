'use client';

import Link from 'next/link';
import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e8f3ec] bg-background-light/95 backdrop-blur supports-[backdrop-filter]:bg-background-light/60  ">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href={'/'}>
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center size-8 rounded-full bg-primary/20 text-primary">
                <span className="material-symbols-outlined text-[20px]">
                  bakery_dining
                </span>
              </div>
              <span className="text-lg font-bold tracking-tight text-text-main ">
                Toko Klepon Malang
              </span>
            </div>
          </Link>
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {['Home', 'Catalog', 'About', 'Contact'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-sm font-medium text-text-main hover:text-primary transition-colors ">
                {item}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <a
              className="hidden md:block text-xs font-medium text-text-secondary hover:text-primary "
              href="#">
              Admin Login
            </a>
            <Link href={'/order'}>
              <button className="relative flex items-center justify-center size-10 rounded-lg bg-[#e8f3ec] text-text-main hover:bg-primary/20 transition-colors ">
                <span className="material-symbols-outlined">
                  shopping_cart
                </span>
                {/* <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                  2
                </span> */}
              </button>
            </Link>
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden flex items-center justify-center size-10 rounded-lg text-text-main hover:bg-gray-100 ">
              <span className="material-symbols-outlined">menu</span>
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu Dropdown logic would go here */}
    </header>
  );
};

export default Navbar;
