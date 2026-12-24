import './App.css';
import { lazy, Suspense, useLayoutEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';

//COMPONENTS
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop.jsx'
import PageTransition from './components/PageTransition';
import { useRouteMeta } from './components/usePageMeta';
import { useInternalLinks } from './components/useInternalLinks';

//PAGES
const Home = lazy(() => import('./pages/home.jsx'));
const Projects = lazy(() => import('./pages/Projects.jsx'));
const Services = lazy(() => import('./pages/Services.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const NotFound = lazy(() => import('./pages/NotFound'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const ContactCard = lazy(() => import('./pages/ContactCard.jsx'));
const WebsiteDevelopment = lazy(() => import('./pages/WebsiteDevelopment.jsx'));
const VisualContent = lazy(() => import('./pages/VisualContent.jsx'));
const SocialMedia = lazy(() => import('./pages/SocialMedia.jsx'));
const Work = lazy(() => import('./pages/Work.jsx'));
const PortraitStudio = lazy(() => import('./pages/PortraitStudio.jsx'));
const Terms = lazy(() => import('./pages/Terms.jsx'));
const Redirect = lazy(() => import('./components/redirect.jsx'));

// Standalone-brand pages render without the main site's navbar and page transition
const STANDALONE_PATHS = ['/portraitstudio'];

const isStandalonePath = (pathname) => STANDALONE_PATHS.includes(pathname.replace(/\/+$/, ''));

// Mounts beside the page inside Suspense, so it only reports once the page's
// code has loaded and it's on screen.
function PageReady({ pathname, onReady }) {
  useLayoutEffect(() => onReady(pathname), [pathname, onReady]);
  return null;
}

function FollowLocation({ location, shown, onChange }) {
  useLayoutEffect(() => {
    if (location !== shown) onChange(location);
  }, [location, shown, onChange]);
  return null;
}

function App() {
  const location = useLocation();
  // The page on screen. It trails `location` while the curtain closes over it.
  const [shown, setShown] = useState(location);
  const [ready, setReady] = useState(null);
  const isStandalone = isStandalonePath(shown.pathname);
  useRouteMeta(shown.pathname);
  useInternalLinks();

  return (
    <>
      {!isStandalone && <Navbar pathname={shown.pathname.replace(/(.)\/+$/, '$1')} />}
      <ScrollToTop pathname={shown.pathname} />
      {/* On the standalone page this only follows the address, with no curtain.
          The contact card opens from an NFC tap, so it skips the opening. */}
      {isStandalone
        ? <FollowLocation location={location} shown={shown} onChange={setShown} />
        : <PageTransition location={location} shown={shown} ready={ready} onCovered={setShown} skipOpening={shown.pathname.startsWith('/contactcard')} />}
      <Suspense fallback={null}>
        <PageReady key={shown.pathname} pathname={shown.pathname} onReady={setReady} />
        <Routes location={shown}>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/projects' element={<Work />} />
          {/* The old projects page, kept in case we need it again. */}
          <Route path='/projects-old' element={<Projects />} />
          <Route path="/projects/:projectId" element={<ProjectDetail />} />
          <Route path='/services' element={<Services />} />
          <Route path='/visual-content' element={<VisualContent />} />
          <Route path='/social-media' element={<SocialMedia />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/contactcard' element={<ContactCard />} />
          <Route path='/website-development' element={<WebsiteDevelopment />} />
          <Route path='/work' element={<Navigate to='/projects' replace />} />
          <Route path='/portraitstudio' element={<PortraitStudio />} />
          <Route path='/terms' element={<Terms />} />
          <Route path='/privacy' element={<Navigate to='/terms#privacy' replace />} />
          <Route path='/dist/redirect.html' element={<Redirect />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
