import FeatureSection from './components/home/FeatureSection';
import Navbar from './components/layouts/Navbar';
import Hero from './components/home/Hero';
import Catalog from './components/home/Catalog';
import Footer from './components/layouts/footer';

const FloatingButton = () => (
  <div className="fixed bottom-6 right-6 z-40">
    <button className="flex items-center gap-3 rounded-full bg-primary py-3 px-6 text-text-main shadow-lg shadow-primary/40 transition-transform hover:-translate-y-1 hover:shadow-xl active:scale-95">
      <span className="material-symbols-outlined text-[24px]">
        chat
      </span>
      <span className="font-bold">Order via WhatsApp</span>
    </button>
  </div>
);
export default function Home() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-text-main antialiased min-h-screen flex flex-col font-['Spline_Sans']">
      <main className="flex-grow">
        <Hero />
        <Catalog />
        <FeatureSection />
      </main>
    </div>
  );
}
