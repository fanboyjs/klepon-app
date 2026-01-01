'use client';

export interface OrderHeaderProps {
  title: string;
  description: string;
  storeAddress: string;
}

export default function OrderHeader({
  title,
  description,
  storeAddress,
}: OrderHeaderProps) {
  return (
    <div className="mb-10">
      <h1 className="text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em] mb-2">
        {title}
      </h1>

      <p className="text-gray-600 text-base font-normal max-w-2xl mb-6">
        {description}
      </p>

      <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 flex gap-4 items-start max-w-3xl">
        <span className="material-symbols-outlined text-primary mt-0.5">
          storefront
        </span>

        <div>
          <p className="font-bold text-sm text-[#0e1b13]">
            Self-Pickup Only
          </p>

          <p className="text-sm text-gray-700 ">
            We currently do not offer delivery. All orders must be
            collected from our store at{' '}
            <span className="font-semibold">{storeAddress}</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
