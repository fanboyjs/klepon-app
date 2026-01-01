'use client';

interface OrderSummaryItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

interface OrderSummaryProps {
  items: OrderSummaryItem[];
  total: number;
}

export default function OrderSummary({
  items,
  total,
}: OrderSummaryProps) {
  return (
    <div className="bg-surface-light rounded-xl p-6 shadow  flex flex-col gap-6">
      <div className="flex items-center gap-2 border-b border-gray-200 pb-4">
        <span className="material-symbols-outlined text-primary">
          shopping_bag
        </span>
        <h3 className="text-xl font-bold">Your Order</h3>
      </div>

      <div className="flex flex-col gap-4">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between">
            <div>
              <span className="font-semibold text-sm">
                {item.name}
              </span>
              <span className="block text-xs text-gray-500">
                {item.qty} x Rp {item.price}
              </span>
            </div>

            <span className="font-bold">
              Rp {item.price * item.qty}
            </span>
          </div>
        ))}
      </div>

      <div className="h-px bg-gray-100" />

      <div className="flex justify-between font-bold text-lg">
        <span>Total</span>
        <span className="text-primary">Rp {total}</span>
      </div>
    </div>
  );
}
