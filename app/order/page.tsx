'use client';

import { useState } from 'react';
import OrderSummary from '@/app/components/home/OrderSummary';
import OrderProductCard from '@/app/components/home/OrderProductCard';
import { products } from '@/app/data/static';
import OrderHeader from '../components/home/OrderHeader';

interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

export default function Page() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: any) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);

      if (exists) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          qty: 1,
        },
      ];
    });
  };

  const removeFromCart = (product: any) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty - 1 }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  console.log(cart);

  return (
    <div className="min-h-screen flex flex-col container mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <OrderHeader
        title="Order Fresh Klepon"
        description="Pre-order your favorite traditional snacks online and pick them up fresh at our Malang store."
        storeAddress="Jl. Soekarno Hatta No. 9, Malang"
      />
      <div className="grid lg:grid-cols-12 gap-8 mt-10">
        {/* LEFT SIDE – PRODUCT LIST */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {products.map((product) => (
            <OrderProductCard
              product={product}
              key={product.id}
              onAdd={() => addToCart(product)}
              onMinus={() => removeFromCart(product)}
            />
          ))}
        </div>

        {/* RIGHT SIDE – SUMMARY */}
        <div className="lg:col-span-4 sticky top-24">
          <OrderSummary items={cart} total={total} />
        </div>
      </div>
    </div>
  );
}
