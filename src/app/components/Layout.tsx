import { Outlet } from 'react-router';
import { Header } from './Header';
import { Footer } from './Footer';

export function Layout() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 font-sans text-zinc-900 dark:text-zinc-100 selection:bg-zinc-200 dark:selection:bg-zinc-800 transition-colors">
      <Header />
      <main className="flex-1 flex flex-col min-h-[calc(100vh-140px)]">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
