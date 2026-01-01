'use client';

import { useState } from 'react';

export interface Product {
  id: number;
  name: string;
  desc: string;
  price: number;
  image: string;
  badge?: string;
}

export interface OrderProductCardProps {
  product: Product;
  simple?: boolean;
  onAdd: (product: Product) => void;
  onMinus: (product: Product) => void;
}

export default function OrderProductCard({
  product,
  simple = false,
  onAdd,
  onMinus,
}: OrderProductCardProps) {
  const { name, desc, price, image, badge } = product;

  const [quantity, setQuantity] = useState<number>(0);

  const handleAdd = () => {
    setQuantity((q) => q + 1);
    onAdd(product);
  };

  const handleMinus = () => {
    if (quantity === 0) return;
    setQuantity((q) => q - 1);
    onMinus(product);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 rounded-xl bg-surface-light p-4 shadow hover:border-primary/20 transition-all">
      <div
        className="w-full sm:w-48 bg-cover bg-center rounded-lg aspect-[4/3]"
        style={{ backgroundImage: `url(${image})` }}
      />

      <div className="flex flex-1 flex-col justify-between gap-4">
        <div>
          <div className="flex justify-between">
            <h3 className="text-lg font-bold">{name}</h3>

            {badge && (
              <span className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full">
                {badge}
              </span>
            )}
          </div>

          <p className="text-gray-500  text-sm">{desc}</p>

          <p className="text-primary font-bold text-lg mt-1">
            Rp {price}
            <span className="text-xs text-gray-400">
              {' '}
              / box (10 pcs)
            </span>
          </p>
        </div>

        {simple ? (
          <button
            onClick={handleAdd}
            className="h-9 px-4 bg-gray-100 rounded-lg text-sm font-bold">
            Add to Order
          </button>
        ) : (
          <div className="flex gap-3 self-start">
            <button
              onClick={handleMinus}
              className="size-8 rounded-full bg-gray-100">
              −
            </button>

            <span className="font-bold">{quantity}</span>

            <button
              onClick={handleAdd}
              className="size-8 rounded-full bg-primary text-white">
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
