import { Link, Outlet } from "react-router";

export function MainLayout({ children }: { children?: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-cream flex flex-col font-ge-serif text-ink">
      <header className="sticky top-0 z-50 bg-cream border-b border-taupe-light px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-alegreya font-bold text-ink">
          dermalicious
        </Link>
        <nav className="flex items-center gap-6 font-alegreya">
          <Link to="/services" className="hover:text-taupe transition-colors">Services</Link>
          <Link to="/about" className="hover:text-taupe transition-colors">About</Link>
          <Link to="/contact" className="hover:text-taupe transition-colors">Contact</Link>
        </nav>
      </header>
      <main className="flex-1 flex flex-col">
        {children ?? <Outlet />}
      </main>
    </div>
  );
}
