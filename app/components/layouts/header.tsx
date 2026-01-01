export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background-light">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2 font-bold">
          🍡 <span>Toko Klepon Malang</span>
        </div>

        <nav className="hidden md:flex gap-6 text-sm">
          <a href="#">Home</a>
          <a className="text-primary" href="#">
            Catalog
          </a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>

        <div className="flex items-center gap-4">
          <a className="text-xs text-gray-500" href="#">
            Admin Login
          </a>
          <button className="rounded-lg bg-primary/20 p-2">🛒</button>
        </div>
      </div>
    </header>
  );
}
