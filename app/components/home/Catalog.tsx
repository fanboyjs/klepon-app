'use client'; // Penting untuk Next.js App Router agar bisa pakai useState
import React, { useState } from 'react';
import { products } from '../../data/static';

const Catalog = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Original', 'Box Sets', 'Catering'];

  // Logic Filter
  const filteredProducts =
    activeFilter === 'All'
      ? products
      : products.filter((p) => p.category === activeFilter);

  return (
    <section className="py-8 bg-[#f8fbfa]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Buttons */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-[#0e1b13] mb-1">
              Our Menu
            </h2>
            <p className="text-[#50956c]">
              Select from our daily fresh variants
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`inline-flex h-9 items-center px-4 text-sm font-bold rounded-lg transition-all border
                  ${
                    activeFilter === cat
                      ? 'bg-[#36e27b] text-[#0e1b13] border-[#36e27b] shadow-md'
                      : 'bg-white text-[#0e1b13] border-gray-200 hover:border-[#36e27b] hover:text-[#36e27b]'
                  }`}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Produk */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-sm border border-gray-100 transition-all hover:shadow-lg hover:-translate-y-1">
              <div className="relative aspect-square overflow-hidden bg-gray-100">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('${product.image}')`,
                  }}
                />
                {product.badge && (
                  <div className="absolute top-3 left-3">
                    <span className="bg-white/90 px-2 py-1 text-xs font-bold rounded shadow-sm">
                      {product.badge}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-4">
                <h3 className="text-lg font-bold text-[#0e1b13]">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-2 mt-1">
                  {product.desc}
                </p>

                <div className="mt-auto flex items-center justify-between pt-4">
                  <span className="text-lg font-bold text-[#36e27b]">
                    {product.price}
                  </span>
                  <button className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#e8f3ec] text-[#36e27b] hover:bg-[#36e27b] hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-[20px]">
                      {product.isCatering
                        ? 'arrow_forward'
                        : 'add_shopping_cart'}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400">
              No products found in this category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Catalog;
