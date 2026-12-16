import { useEffect, useState } from 'react';
import { EventScheduleView } from './components/EventScheduleView';
import { InvitationView } from './components/InvitationView';
import { MusicPlayer } from './components/MusicPlayer';
import { Navbar } from './components/Navbar';
import { RsvpWishesView } from './components/RsvpWishesView';
import { StoryGalleryView } from './components/StoryGalleryView';
import type { LangMode, PageView } from './data/weddingData';
import { seedWeddingDataToFirestore } from './utils/seedDatabase';

function getInitialView(): PageView {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash === 'schedule' || hash === 'story' || hash === 'rsvp') {
    return hash;
  }
  return 'invitation';
}

export default function App() {
  const [activeView, setActiveView] = useState<PageView>(getInitialView);
  const [lang, setLang] = useState<LangMode>('bn');
  const [curtainOpen, setCurtainOpen] = useState(false);

  // Seed database with wedding data and images on mount
  useEffect(() => {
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
      setActiveView(getInitialView());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (view: PageView) => {
    if (view !== 'invitation') {
      setCurtainOpen(true);
    }
    setActiveView(view);
    const nextHash = view === 'invitation' ? '#top' : `#${view}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-ivory text-brown font-body">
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
  );
}
