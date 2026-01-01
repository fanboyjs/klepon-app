import React from 'react';

const Hero = () => {
  return (
    <section className="relative w-full">
      <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-gray-900 shadow-xl">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent z-10"></div>
            <div
              className="h-full w-full bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCmvpqTUDLUaBBJ03mVXfLE3YI6j1NVBi0Xc3-XRBVO8I16yq72Uk41k_R8Xv6QYHWSyOP1lnuBck_64yrJxCw1KpHJ6u-i3cXqhnTRW7ZpxhB-b7kugM1IPHWVZ52erT913b_IZ83B8EFmeD5FmFLhBH9LMz4-9Bpo3KglqEgCjLji-sBCIm0iWvrvRttZcY_X0DRp6U8-jcxy6mtZ-2--CVyOzqufldwoXOlj789UWACw5W_uH-OtrcV13lTJsSNdk7Gglt-kL9M')",
              }}></div>
          </div>
          <div className="relative z-20 flex min-h-[400px] flex-col justify-center px-6 py-12 sm:px-12 lg:w-2/3">
            <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl mb-4">
              Authentic Taste <br />
              <span className="text-primary">of Malang</span>
            </h1>
            <p className="max-w-md text-lg text-gray-200 mb-8 font-medium">
              Freshly made daily using traditional recipes. The
              softest, sweetest Klepon in town, delivered straight to
              your door.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-6 text-base font-bold text-text-main transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-primary/30">
                View Menu
              </button>
              <button className="inline-flex h-12 items-center justify-center rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 px-6 text-base font-bold text-white transition-colors hover:bg-white/20">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
