import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { MobileDrawer } from './MobileDrawer';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

/** Authenticated frame: sidebar (desktop) / icon rail (tablet) / drawer (phone) + top bar + content. */
export default function AppShell() {
  const { pathname } = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [railExpanded, setRailExpanded] = useState(false);

  // On every page change: close menus, reset scroll, and move focus to the content for screen readers.
  useEffect(() => {
    setDrawerOpen(false);
    setRailExpanded(false);
    window.scrollTo(0, 0);
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className="min-h-screen md:flex">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-brand-800 focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <Sidebar expanded={railExpanded} onCollapse={() => setRailExpanded(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar onOpenMenu={() => setDrawerOpen(true)} railExpanded={railExpanded} onToggleRail={() => setRailExpanded((v) => !v)} />
        <main
          id="main"
          tabIndex={-1}
          className="w-full flex-1 px-4 py-6 focus:outline-none focus-visible:ring-0 sm:px-6 lg:px-8 lg:py-8 xl:px-10"
        >
          <Outlet />
        </main>
      </div>
      {drawerOpen && <MobileDrawer onClose={() => setDrawerOpen(false)} />}
    </div>
  );
}
