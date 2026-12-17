import { useEffect, useState } from 'react';
import { EventScheduleView } from './components/EventScheduleView';
import { InvitationView } from './components/InvitationView';
import { MusicPlayer } from './components/MusicPlayer';
import { Navbar } from './components/Navbar';
import { RsvpWishesView } from './components/RsvpWishesView';
import { StoryGalleryView } from './components/StoryGalleryView';
import { SwastikWatermarkSvg } from './components/WeddingMotifs';
import { AdminAuthProvider } from './context/AdminAuthContext';
import { AssetsProvider } from './context/AssetsContext';
import type { LangMode, PageView } from './data/weddingData';
import { testConnection } from './firebase';
import { seedWeddingDataToFirestore } from './utils/seedDatabase';

function getInitialView(): PageView {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash === 'schedule' || hash === 'story' || hash === 'rsvp') {
    return hash;
  }
  if (hash === 'admin') {
    return 'story';
  }
  return 'invitation';
}

export default function App() {
  const [activeView, setActiveView] = useState<PageView>(getInitialView);
  const [lang, setLang] = useState<LangMode>('bn');
  const [curtainOpen, setCurtainOpen] = useState(() => getInitialView() !== 'invitation');

  // Verify Firestore connection and seed initial wedding data on mount
  useEffect(() => {
    testConnection();
    seedWeddingDataToFirestore();
  }, []);

  // Sync data-lang-mode on body so `.lang-bn` / `.lang-en` CSS rules apply globally
  useEffect(() => {
    document.body.setAttribute('data-lang-mode', lang);
    document.documentElement.setAttribute('lang', lang);
  }, [lang]);

  // Keep URL hash in sync with active view
  useEffect(() => {
    const onHashChange = () => {
      const nextView = getInitialView();
      if (nextView !== 'invitation') {
        setCurtainOpen(true);
      }
      setActiveView(nextView);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (view: PageView) => {
    const resolvedView = view === 'admin' ? 'story' : view;
    if (resolvedView !== 'invitation') {
      setCurtainOpen(true);
    }
    setActiveView(resolvedView);
    const nextHash = resolvedView === 'invitation' ? '#top' : `#${resolvedView}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AdminAuthProvider>
      <AssetsProvider>
        <div className="min-h-screen bg-ivory text-brown font-body relative">
          {/* Faint Background Swastik Watermark Across Every Page */}
          <div
            className="fixed inset-0 flex items-center justify-center pointer-events-none select-none z-[1]"
            aria-hidden="true"
          >
            <SwastikWatermarkSvg className="w-[260px] sm:w-[400px] md:w-[500px] max-w-[85vw] h-auto opacity-[0.055]" />
          </div>

          <Navbar
            activeView={activeView}
            onNavigate={handleNavigate}
            lang={lang}
            onLangChange={setLang}
            curtainOpen={curtainOpen}
          />

          {activeView === 'invitation' && (
            <InvitationView
              lang={lang}
              curtainOpen={curtainOpen}
              onOpenCurtain={() => {
                setCurtainOpen(true);
                setActiveView('invitation');
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              onNavigate={handleNavigate}
            />
          )}
          {activeView === 'schedule' && <EventScheduleView onNavigate={handleNavigate} />}
          {activeView === 'story' && <StoryGalleryView lang={lang} onNavigate={handleNavigate} />}
          {activeView === 'rsvp' && <RsvpWishesView lang={lang} />}

          <MusicPlayer autoPlayTrigger={curtainOpen} />
        </div>
      </AssetsProvider>
    </AdminAuthProvider>
  );
}
