import { BrowserRouter, HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Nav from './components/Nav';
import Footer from './components/Footer';
import DraftBanner from './components/DraftBanner';
import Home from './pages/Home';
import Photos from './pages/Photos';
import Evolution from './pages/Evolution';
import { evolution } from './lib/content';
import NotFound from './pages/NotFound';

// One ongoing homepage. The Miami event pages (Experience, Lineup, Guide,
// Partners, Today) stay in src/pages for reference but are no longer routed;
// their old URLs redirect to the Miami recap (vercel.json does this server-side).
const OLD_EVENT_PATHS = ['/lineup', '/guide', '/partners', '/schedule'];
// HashRouter is only used for the shareable preview build (VITE_HASH_ROUTER=1).
const Router = import.meta.env.VITE_HASH_ROUTER === '1' ? HashRouter : BrowserRouter;

// Preview-only build (VITE_PREVIEW_EVOLUTION=1) renders the exhibit at any path,
// so it can be reviewed on a static host. Never set this for production.
const PREVIEW_EVOLUTION = import.meta.env.VITE_PREVIEW_EVOLUTION === '1';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    // The exhibit page handles its own era anchors (sticky header offset).
    if (pathname === evolution.path || PREVIEW_EVOLUTION) return;
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { el.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollManager />
      <a href="#main" style={{ position: 'absolute', left: '-9999px' }} onFocus={(e) => { e.target.style.left = '16px'; e.target.style.top = '16px'; e.target.style.zIndex = 100; }} onBlur={(e) => { e.target.style.left = '-9999px'; }}>
        Skip to content
      </a>
      <DraftBanner />
      <Nav />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/photos" element={<Photos />} />
          {OLD_EVENT_PATHS.map((p) => <Route key={p} path={p} element={<Navigate to="/#miami" replace />} />)}
          <Route path={evolution.path} element={<Evolution />} />
          <Route path="*" element={PREVIEW_EVOLUTION ? <Evolution /> : <NotFound />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}
