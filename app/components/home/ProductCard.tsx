import React from 'react';

// @ts-ignore
const ProductCard = ({ product }) => {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl bg-white shadow-sm border border-gray-100 transition-all hover:shadow-lg hover:-translate-y-1 ">
      {/* Image Section */}
      <div className="relative aspect-square w-full overflow-hidden bg-gray-100">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
          style={{
            backgroundImage: `url('${product.image}')`,
          }}></div>
        {product.badge && (
          <div className="absolute top-3 left-3">
            <span
              className={`inline-block rounded-md px-2 py-1 text-xs font-bold backdrop-blur-sm shadow-sm ${product.badgeColor}`}>
              {product.badge}
            </span>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2">
          <h3 className="text-lg font-bold text-text-main dark:text-white">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500 line-clamp-2">
            {product.desc}
          </p>
        </div>

        {/* Footer Card */}
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-lg font-bold text-primary dark:text-primary">
            {product.price}
          </span>
          <button className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#e8f3ec] text-primary transition-colors hover:bg-primary hover:text-text-main">
            <span className="material-symbols-outlined text-[20px]">
              {product.type === 'catering'
                ? 'arrow_forward'
                : 'add_shopping_cart'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
