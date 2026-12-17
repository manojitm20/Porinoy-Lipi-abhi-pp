import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { collection, onSnapshot, query } from 'firebase/firestore';
import { useAdminAuth } from '../context/AdminAuthContext';
import { useAssets } from '../context/AssetsContext';
import { db } from '../firebase';
import { IMAGES, LangMode, PageView, StoryItem, toBnDigits } from '../data/weddingData';
import { AdminDashboardView } from './AdminDashboardView';
import { SafeImage } from './SafeImage';

interface StoryGalleryViewProps {
  lang: LangMode;
  onNavigate: (view: PageView) => void;
}

type ChapterFilter = 'all' | 'early' | 'celebration';
type AdminPanelTab = 'stories' | 'elements';

const PLACES_LIST = ['Bathuari', 'Mohammadpur'];

export const StoryGalleryView: React.FC<StoryGalleryViewProps> = ({ lang, onNavigate }) => {
  const { getAssetUrl } = useAssets();
  const {
    token,
    adminId,
    isAuthenticated: isAdminLoggedIn,
    authConfigured,
    envManaged,
    checkingStatus,
    refreshStatus,
    loginWithCredentials,
    setupFirstAdmin,
    logout,
  } = useAdminAuth();

  const resolveStoryImage = (src: string) => {
    const entry = Object.entries(IMAGES).find(([, path]) => path === src);
    return entry ? getAssetUrl(entry[0], src) : src;
  };

  const [filter, setFilter] = useState<ChapterFilter>('all');
  const [adminTab, setAdminTab] = useState<AdminPanelTab>('stories');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [firestoreStories, setFirestoreStories] = useState<StoryItem[]>([]);
  const [dbStories, setDbStories] = useState<StoryItem[]>([]);
  const [showAdminLoginModal, setShowAdminLoginModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [confirmAdminPass, setConfirmAdminPass] = useState('');
  const [loginError, setLoginError] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);

  // Form states for Upload/Edit Story
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formImage, setFormImage] = useState('');
  const [formChapter, setFormChapter] = useState<'early' | 'celebration'>('early');
  const [formPlace, setFormPlace] = useState('Bathuari');
  const [formDate, setFormDate] = useState(() => new Date().toISOString().slice(0, 16));
  const [formTitleBn, setFormTitleBn] = useState('');
  const [formTitleEn, setFormTitleEn] = useState('');
  const [formDescBn, setFormDescBn] = useState('');
  const [formDescEn, setFormDescEn] = useState('');
  const [storyFormError, setStoryFormError] = useState('');
  const [savingStory, setSavingStory] = useState(false);

  // Fetch custom stories persisted in Cloud SQL
  const fetchDbStories = useCallback(async () => {
    try {
      const res = await fetch('/api/stories', { cache: 'no-store' });
      if (!res.ok) return;
      const json = (await res.json()) as {
        stories?: Array<{
          storyKey: string;
          chapter: string;
          image: string;
          alt: string;
          tiltClass: string;
          pinColorClass: string;
          metaBn: string;
          metaEn: string;
          titleBn: string;
          titleEn: string;
          descBn: string;
          descEn: string;
        }>;
      };
      if (Array.isArray(json.stories)) {
        setDbStories(
          json.stories.map((s) => ({
            id: Number(s.storyKey) || 0,
            chapter: s.chapter === 'celebration' ? 'celebration' : 'early',
            image: s.image,
            alt: s.alt,
            tiltClass: s.tiltClass,
            pinColorClass: s.pinColorClass,
            metaBn: s.metaBn,
            metaEn: s.metaEn,
            titleBn: s.titleBn,
            titleEn: s.titleEn,
            descBn: s.descBn,
            descEn: s.descEn,
          })),
        );
      }
    } catch (err) {
      console.warn('Could not load stories from backend:', err);
    }
  }, []);

  useEffect(() => {
    fetchDbStories();
  }, [fetchDbStories]);

  // Sync baseline stories in real-time from Firestore
  useEffect(() => {
    try {
      const q = query(collection(db, 'storyItems'));
      const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const fetched: StoryItem[] = [];
          snapshot.forEach((docSnap) => {
            const data = docSnap.data();
            fetched.push({
              id: Number(data.id ?? docSnap.id),
              chapter: data.chapter || 'early',
              image: data.image || '',
              alt: data.alt || data.titleEn || 'Wedding milestone',
              tiltClass: data.tiltClass || '-rotate-2',
              pinColorClass: data.pinColorClass || 'bg-light-secondary',
              metaBn: data.metaBn || '',
              metaEn: data.metaEn || '',
              titleBn: data.titleBn || '',
              titleEn: data.titleEn || '',
              descBn: data.descBn || '',
              descEn: data.descEn || '',
            });
          });
          setFirestoreStories(fetched);
        },
        (error) => {
          console.warn('Firestore stories sync error:', error);
        },
      );
      return () => unsubscribe();
    } catch (err) {
      console.warn('Firestore stories not initialized:', err);
    }
  }, []);

  // Merge Firestore baseline stories with Cloud SQL admin stories (Cloud SQL overrides by id)
  const stories = useMemo(() => {
    const merged = new Map<number, StoryItem>();
    for (const s of firestoreStories) {
      merged.set(s.id, s);
    }
    for (const s of dbStories) {
      merged.set(s.id, s);
    }
    return Array.from(merged.values()).sort((a, b) => a.id - b.id);
  }, [firestoreStories, dbStories]);

  const visibleItems = stories.filter(
    (item) => filter === 'all' || item.chapter === filter,
  );

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (lightboxIdx === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % stories.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + stories.length) % stories.length,
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIdx, stories.length]);

  const activeStory = lightboxIdx !== null ? stories[lightboxIdx] : null;

  const handleAdminAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setAuthSubmitting(true);
    try {
      if (authConfigured === false) {
        if (adminPass !== confirmAdminPass) {
          setLoginError('Passwords do not match.');
          setAuthSubmitting(false);
          return;
        }
        await setupFirstAdmin(adminUser.trim(), adminPass);
      } else {
        await loginWithCredentials(adminUser.trim(), adminPass);
      }
      setShowAdminLoginModal(false);
      setAdminUser('');
      setAdminPass('');
      setConfirmAdminPass('');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Login failed.';
      if (message.toLowerCase().includes('already configured')) {
        setConfirmAdminPass('');
        setLoginError(
          'Admin credentials are configured in Secrets. Enter your Admin ID (default: Admin) and Passcode below to log in.',
        );
      } else {
        setLoginError(message);
      }
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setStoryFormError('');
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const maxDim = 1200;
      const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
      const w = Math.max(1, Math.round(img.naturalWidth * scale));
      const h = Math.max(1, Math.round(img.naturalHeight * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setStoryFormError('Could not process selected photo.');
        return;
      }
      ctx.drawImage(img, 0, 0, w, h);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
      setFormImage(dataUrl);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      setStoryFormError('Could not read the selected image file.');
    };
    img.src = objectUrl;
  };

  const handleSaveStory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitleBn.trim() || !formTitleEn.trim() || !formImage) {
      setStoryFormError('Please provide an image and titles in both Bengali and English.');
      return;
    }
    if (!token) {
      setStoryFormError('Admin session expired. Please log in again.');
      return;
    }

    setSavingStory(true);
    setStoryFormError('');
    const newId = editingId !== null ? editingId : Date.now();
    const tiltOptions = ['-rotate-2', 'rotate-1', 'rotate-2', '-rotate-1', 'rotate-0'];
    const pinOptions = ['bg-light-secondary', 'bg-light-primary'];
    const tiltClass = tiltOptions[newId % tiltOptions.length];
    const pinColorClass = pinOptions[newId % pinOptions.length];

    const formattedDate = new Date(formDate).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    const storyPayload: StoryItem = {
      id: newId,
      chapter: formChapter,
      image: formImage,
      alt: formTitleEn.trim(),
      tiltClass,
      pinColorClass,
      metaBn: `${formPlace} · ${formattedDate}`,
      metaEn: `${formPlace} · ${formattedDate}`,
      titleBn: formTitleBn.trim(),
      titleEn: formTitleEn.trim(),
      descBn: formDescBn.trim() || formTitleBn.trim(),
      descEn: formDescEn.trim() || formTitleEn.trim(),
    };

    try {
      const res = await fetch('/api/admin/stories', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          storyKey: String(newId),
          ...storyPayload,
        }),
      });
      if (res.status === 401 || res.status === 403) {
        logout();
        throw new Error('Admin session expired. Please log in again.');
      }
      if (!res.ok) {
        const errJson = (await res.json()) as { error?: string };
        throw new Error(errJson.error || 'Could not save story.');
      }
      await fetchDbStories();
      setShowUploadModal(false);
      setEditingId(null);
      setFormImage('');
      setFormTitleBn('');
      setFormTitleEn('');
      setFormDescBn('');
      setFormDescEn('');
      setFormDate(new Date().toISOString().slice(0, 16));
    } catch (err: unknown) {
      setStoryFormError(err instanceof Error ? err.message : 'Failed to save story.');
    } finally {
      setSavingStory(false);
    }
  };

  const handleStartEdit = (story: StoryItem) => {
    setEditingId(story.id);
    setFormImage(story.image);
    setFormChapter(story.chapter);
    setFormTitleBn(story.titleBn);
    setFormTitleEn(story.titleEn);
    setFormDescBn(story.descBn);
    setFormDescEn(story.descEn);
    setStoryFormError('');
    setShowUploadModal(true);
  };

  const handleDeleteStory = async (id: number) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/admin/stories/${encodeURIComponent(String(id))}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401 || res.status === 403) {
        logout();
        return;
      }
      setConfirmDeleteId(null);
      await fetchDbStories();
    } catch (err) {
      console.warn('Failed to delete story:', err);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-1">
        {/* HERO HEADER */}
        <section className="relative bg-emerald-deep text-paper py-gutter-xl px-page-margin overflow-hidden border-b-4 border-turmeric">
          <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" aria-hidden="true">
            <defs>
              <pattern id="damaskPatternStory" width="60" height="60" patternUnits="userSpaceOnUse">
                <path
                  d="M30 6 C38 18 54 18 54 30 C54 42 38 42 30 54 C22 42 6 42 6 30 C6 18 22 18 30 6 Z"
                  fill="none"
                  stroke="#f2d27a"
                  strokeWidth="1.2"
                />
                <circle cx="30" cy="30" r="4" fill="#d99a0b" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#damaskPatternStory)" />
          </svg>

          <div className="relative z-10 max-w-5xl mx-auto text-center">
            <p className="font-headline text-headline-md text-gold-lt mb-gutter-xs">
              <span className="lang-bn">স্মৃতির অ্যালবাম</span>
              <span className="lang-en font-title italic text-title-lg">Memories &amp; Milestones</span>
            </p>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-paper font-bold mb-gutter-md">
              <span className="lang-bn block">আমাদের গল্প</span>
              <span className="lang-en font-title italic text-gold-lt block">
                Our Story · Polaroid Keepsakes
              </span>
            </h1>
            <p className="font-body text-body-md text-paper/90 max-w-2xl mx-auto mb-gutter-lg">
              <span className="lang-bn block">
                প্রথম আলাপ থেকে শুরু করে শুভ পরিণয় পর্যন্ত অভিজিৎ ও প্রগতির পথচলার কিছু প্রিয় মুহূর্ত।
              </span>
              <span className="lang-en font-title text-body-lg text-paper/90 block">
                Treasured chapters from Abhijit &amp; Pragati’s journey—tap any Polaroid to view up close.
              </span>
            </p>

            {/* UNIFIED ADMIN ACCESS BUTTON OR DASHBOARD BAR */}
            <div className="mb-gutter-lg flex flex-col items-center justify-center gap-3">
              {!isAdminLoggedIn ? (
                <button
                  type="button"
                  onClick={() => {
                    setShowAdminLoginModal(true);
                    setLoginError('');
                    refreshStatus();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-turmeric text-emerald-ink font-body text-label-sm font-bold shadow-lg hover:bg-gold-lt transition-colors cursor-pointer border border-gold-lt"
                >
                  <span className="material-symbols-outlined text-body-md">admin_panel_settings</span>
                  <span className="lang-bn">অ্যাডমিন লগইন</span>
                  <span className="lang-en">Admin Login</span>
                </button>
              ) : (
                <div className="inline-flex flex-wrap items-center justify-center gap-2.5 bg-emerald-ink/95 border-2 border-turmeric px-5 py-3 rounded-2xl shadow-xl">
                  <div className="inline-flex items-center gap-1.5 text-gold-lt font-body text-sm font-bold mr-1">
                    <span className="material-symbols-outlined text-lg">verified_user</span>
                    <span>Admin ({adminId || 'Active'})</span>
                  </div>

                  {/* Unified Dashboard Switcher */}
                  <button
                    type="button"
                    onClick={() => setAdminTab('stories')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      adminTab === 'stories'
                        ? 'bg-turmeric text-emerald-ink shadow'
                        : 'bg-emerald-deep text-gold-lt border border-turmeric/60 hover:bg-light-primary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-sm">photo_library</span>
                    <span className="lang-bn">গল্পের ছবি</span>
                    <span className="lang-en">Story Polaroids</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAdminTab('elements')}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      adminTab === 'elements'
                        ? 'bg-turmeric text-emerald-ink shadow'
                        : 'bg-emerald-deep text-gold-lt border border-turmeric/60 hover:bg-light-primary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-sm">auto_awesome</span>
                    <span className="lang-bn">সকল উপাদান ও অ্যানিমেশন</span>
                    <span className="lang-en">All Elements &amp; Animations</span>
                  </button>

                  {adminTab === 'stories' && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(null);
                        setFormImage('');
                        setFormTitleBn('');
                        setFormTitleEn('');
                        setFormDescBn('');
                        setFormDescEn('');
                        setStoryFormError('');
                        setShowUploadModal(true);
                      }}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-paper text-emerald-ink font-body text-xs font-bold hover:bg-ivory-2 transition-colors cursor-pointer shadow"
                    >
                      <span className="material-symbols-outlined text-sm">add_photo_alternate</span>
                      <span>Upload Story</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setAdminTab('stories');
                    }}
                    className="px-3 py-1.5 rounded-full bg-light-secondary text-paper text-xs font-bold hover:bg-sindoor-deep transition-colors cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>

            {/* Chapter Filter Tabs (shown when browsing Story Polaroids) */}
            {(!isAdminLoggedIn || adminTab === 'stories') && (
              <div role="tablist" aria-label="Story Chapters" className="inline-flex flex-wrap justify-center gap-gutter-sm">
                <button
                  type="button"
                  role="tab"
                  aria-selected={filter === 'all'}
                  onClick={() => setFilter('all')}
                  className={`px-gutter-lg py-gutter-xs rounded-full font-body text-label-sm font-bold border transition-colors cursor-pointer ${
                    filter === 'all'
                      ? 'bg-turmeric text-emerald-ink border-gold-lt'
                      : 'bg-emerald-ink/70 text-gold-lt border-turmeric hover:bg-light-primary'
                  }`}
                >
                  <span className="lang-bn">সব মুহূর্ত ({stories.length})</span>
                  <span className="lang-en font-label">All Moments ({stories.length})</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={filter === 'early'}
                  onClick={() => setFilter('early')}
                  className={`px-gutter-lg py-gutter-xs rounded-full font-body text-label-sm font-bold border transition-colors cursor-pointer ${
                    filter === 'early'
                      ? 'bg-turmeric text-emerald-ink border-gold-lt'
                      : 'bg-emerald-ink/70 text-gold-lt border-turmeric hover:bg-light-primary'
                  }`}
                >
                  <span className="lang-bn">প্রথম দিনের স্মৃতি</span>
                  <span className="lang-en font-label">Early Chapters</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={filter === 'celebration'}
                  onClick={() => setFilter('celebration')}
                  className={`px-gutter-lg py-gutter-xs rounded-full font-body text-label-sm font-bold border transition-colors cursor-pointer ${
                    filter === 'celebration'
                      ? 'bg-turmeric text-emerald-ink border-gold-lt'
                      : 'bg-emerald-ink/70 text-gold-lt border-turmeric hover:bg-light-primary'
                  }`}
                >
                  <span className="lang-bn">উৎসব ও আশীর্বাদ</span>
                  <span className="lang-en font-label">Festivals &amp; Ashirbad</span>
                </button>
              </div>
            )}
          </div>
        </section>

        {/* MAIN CONTENT AREA: UNIFIED ADMIN ELEMENTS STUDIO OR POLAROID GALLERY */}
        <section className="py-section px-page-margin bg-ivory">
          <div className="relative z-10 max-w-6xl mx-auto">
            {isAdminLoggedIn && adminTab === 'elements' ? (
              <AdminDashboardView lang={lang} />
            ) : visibleItems.length === 0 ? (
              <div className="text-center py-16 bg-paper rounded-xl border-2 border-dashed border-turmeric p-8 shadow-inner">
                <span className="material-symbols-outlined text-5xl text-light-secondary mb-3">
                  photo_library
                </span>
                <h3 className="font-headline text-headline-md text-light-primary mb-2">
                  No Story Placards Found
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {isAdminLoggedIn
                    ? 'Click "Upload Story" above to add your first polaroid keepsake!'
                    : 'Log in via Admin Login above to manage story memories and app elements.'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-xl">
                {visibleItems.map((story) => (
                  <article key={story.id} className="polaroid-card flex relative group">
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(stories.findIndex((s) => s.id === story.id))}
                      className={`group/card w-full text-left bg-paper border-2 border-turmeric/80 rounded-lg p-gutter-md pb-gutter-lg shadow-xl flex flex-col ${
                        story.tiltClass
                      } hover:rotate-0 transition-transform duration-reveal-enter cursor-pointer focus:outline-none focus:ring-2 focus:ring-turmeric`}
                    >
                      <div
                        className="w-full flex justify-center -mt-gutter-lg mb-gutter-sm"
                        aria-hidden="true"
                      >
                        <span className="inline-flex items-center justify-center w-10 h-5 rounded-sm bg-gold-lt/90 border border-turmeric-deep shadow-sm">
                          <span className={`w-2 h-2 rounded-full ${story.pinColorClass}`} />
                        </span>
                      </div>
                      {/* Auto 2:3 structured polaroid image frame */}
                      <div className="w-full aspect-[2/3] max-h-72 overflow-hidden rounded-sm border border-turmeric/40 bg-ivory-2 mb-gutter-md">
                        <SafeImage
                          src={resolveStoryImage(story.image)}
                          alt={story.alt || story.titleEn}
                          className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-reveal-enter"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between gap-gutter-xs">
                        <div>
                          <p className="font-label text-label-sm text-light-secondary font-bold uppercase tracking-wider mb-gutter-xs">
                            <span className="lang-bn">{story.metaBn}</span>
                            <span className="lang-en">{story.metaEn}</span>
                          </p>
                          <h2 className="font-headline text-headline-md text-light-primary leading-snug">
                            <span className="lang-bn block">{story.titleBn}</span>
                            <span className="lang-en font-title text-title-lg block">
                              {story.titleEn}
                            </span>
                          </h2>
                        </div>
                        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                          <span className="lang-bn block">{story.descBn}</span>
                          <span className="lang-en block">{story.descEn}</span>
                        </p>
                      </div>
                    </button>

                    {/* Admin Edit / Delete Floating Action Buttons on Card */}
                    {isAdminLoggedIn && (
                      <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 opacity-95 group-hover:opacity-100 transition-opacity">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleStartEdit(story);
                          }}
                          aria-label="Edit story placard"
                          className="w-9 h-9 rounded-full bg-turmeric text-emerald-ink border border-gold-lt shadow-md flex items-center justify-center hover:bg-gold-lt cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-sm">edit</span>
                        </button>
                        {confirmDeleteId === story.id ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteStory(story.id);
                            }}
                            className="px-2.5 h-9 rounded-full bg-sindoor text-paper border border-gold-lt shadow-md text-xs font-bold cursor-pointer hover:bg-sindoor-deep"
                          >
                            Confirm
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setConfirmDeleteId(story.id);
                            }}
                            aria-label="Delete story placard"
                            className="w-9 h-9 rounded-full bg-light-secondary text-paper border border-gold-lt shadow-md flex items-center justify-center hover:bg-sindoor-deep cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-sm">delete</span>
                          </button>
                        )}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}

            {/* Bottom Navigation CTAs */}
            <div className="mt-section pt-gutter-lg border-t border-turmeric/40 flex flex-col sm:flex-row items-center justify-center gap-gutter-md">
              <button
                type="button"
                onClick={() => onNavigate('schedule')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-paper border-2 border-gold-lt shadow-lg hover:bg-emerald-deep transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  calendar_month
                </span>
                <span className="lang-bn font-body text-body-md font-bold">
                  অনুষ্ঠানের সময়সূচি দেখুন
                </span>
                <span className="lang-en font-label text-label-lg uppercase tracking-wider">
                  View Event Schedule
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('rsvp')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-secondary text-paper border-2 border-gold-lt shadow-lg hover:bg-sindoor-deep transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  favorite
                </span>
                <span className="lang-bn font-body text-body-md font-bold">
                  উপস্থিতি ও শুভেচ্ছা জানান
                </span>
                <span className="lang-en font-label text-label-lg uppercase tracking-wider">
                  Confirm RSVP &amp; Wishes
                </span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* UNIFIED ADMIN LOGIN / FIRST-RUN SETUP MODAL */}
      {showAdminLoginModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-emerald-ink/85 backdrop-blur-sm flex items-center justify-center p-gutter-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowAdminLoginModal(false);
          }}
        >
          <div className="relative w-full max-w-md bg-paper border-4 border-turmeric rounded-xl p-gutter-xl shadow-2xl">
            <header className="flex items-center justify-between mb-gutter-md pb-gutter-sm border-b border-turmeric/30">
              <h3 className="font-headline text-headline-md text-light-primary font-bold">
                {authConfigured === false ? (
                  <>
                    <span className="lang-bn">প্রথমবার অ্যাডমিন সেটআপ</span>
                    <span className="lang-en">Set Up Admin Login</span>
                  </>
                ) : (
                  <>
                    <span className="lang-bn">অ্যাডমিন লগইন ড্যাশবোর্ড</span>
                    <span className="lang-en">Admin Dashboard Login</span>
                  </>
                )}
              </h3>
              <button
                type="button"
                onClick={() => setShowAdminLoginModal(false)}
                className="w-8 h-8 rounded-full bg-ivory-2 text-light-on-surface border border-turmeric flex items-center justify-center hover:bg-turmeric cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            </header>

            {authConfigured === false ? (
              <p className="mb-4 text-xs text-emerald-ink bg-emerald-deep/10 border border-emerald-deep/30 rounded-lg p-3">
                First-time setup: choose your Admin ID and Password once. Afterward, use those credentials to manage stories and all animated wedding elements.
              </p>
            ) : envManaged ? (
              <p className="mb-4 text-xs text-emerald-ink bg-emerald-deep/10 border border-emerald-deep/30 rounded-lg p-3">
                Enter your Admin ID and Passcode from Secrets (if you did not set <code>ADMIN_ID</code>, use <code>Admin</code> as the ID).
              </p>
            ) : null}

            {loginError && (
              <div className="mb-4 p-3 rounded-lg bg-sindoor/10 border border-sindoor text-sindoor-deep font-body text-label-sm font-semibold">
                {loginError}
              </div>
            )}

            {checkingStatus ? (
              <p className="py-6 text-center text-sm text-brown/75">Checking admin configuration...</p>
            ) : (
              <form onSubmit={handleAdminAuthSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={64}
                    value={adminUser}
                    onChange={(e) => setAdminUser(e.target.value)}
                    placeholder={authConfigured === false ? 'Create Admin ID (e.g. Admin)' : 'Enter your ID'}
                    className="w-full rounded-lg border border-turmeric-deep bg-ivory px-4 py-2.5 text-light-on-surface placeholder:text-light-on-surface/40 focus:ring-2 focus:ring-light-primary/30 outline-none"
                  />
                </div>
                <div>
                  <input
                    type="password"
                    required
                    minLength={4}
                    maxLength={128}
                    value={adminPass}
                    onChange={(e) => setAdminPass(e.target.value)}
                    placeholder={authConfigured === false ? 'Create Password (min 4 chars)' : 'Enter Your Password'}
                    className="w-full rounded-lg border border-turmeric-deep bg-ivory px-4 py-2.5 text-light-on-surface placeholder:text-light-on-surface/40 focus:ring-2 focus:ring-light-primary/30 outline-none"
                  />
                </div>
                {authConfigured === false && (
                  <div>
                    <input
                      type="password"
                      required
                      minLength={4}
                      maxLength={128}
                      value={confirmAdminPass}
                      onChange={(e) => setConfirmAdminPass(e.target.value)}
                      placeholder="Confirm Password"
                      className="w-full rounded-lg border border-turmeric-deep bg-ivory px-4 py-2.5 text-light-on-surface placeholder:text-light-on-surface/40 focus:ring-2 focus:ring-light-primary/30 outline-none"
                    />
                  </div>
                )}
                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="w-full py-3 rounded-full bg-light-primary text-paper font-body text-body-md font-bold border border-gold-lt shadow-lg hover:bg-emerald-deep cursor-pointer transition-colors disabled:opacity-60"
                >
                  {authSubmitting
                    ? 'Please wait...'
                    : authConfigured === false
                      ? 'Save Credentials & Enter Dashboard'
                      : 'Login to Dashboard'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* UPLOAD / EDIT STORY MODAL */}
      {showUploadModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-emerald-ink/90 backdrop-blur-sm flex items-center justify-center p-gutter-md overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowUploadModal(false);
          }}
        >
          <div className="relative w-full max-w-2xl bg-paper border-4 border-turmeric rounded-xl p-gutter-xl shadow-2xl my-8">
            <header className="flex items-center justify-between mb-6 pb-3 border-b border-turmeric/30">
              <h3 className="font-headline text-headline-md text-light-primary font-bold">
                {editingId !== null ? 'Edit Story Placard' : 'Upload New Story Placard (Auto 2:3 Crop)'}
              </h3>
              <button
                type="button"
                onClick={() => setShowUploadModal(false)}
                className="w-8 h-8 rounded-full bg-ivory-2 text-light-on-surface border border-turmeric flex items-center justify-center hover:bg-turmeric cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">close</span>
              </button>
            </header>

            {storyFormError && (
              <div className="mb-4 p-3 rounded-lg bg-sindoor/10 border border-sindoor text-sindoor-deep text-sm font-medium">
                {storyFormError}
              </div>
            )}

            <form onSubmit={handleSaveStory} className="space-y-4">
              {/* Photo Upload & 2:3 Preview */}
              <div>
                <label className="block font-body text-body-sm font-bold text-light-on-surface mb-1">
                  Upload Photo (Automatically cropped to 2:3 ratio) *
                </label>
                <div className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-xl bg-ivory-2 border border-turmeric/50">
                  <div className="w-28 aspect-[2/3] bg-paper rounded-lg overflow-hidden border border-turmeric shadow-md flex items-center justify-center shrink-0">
                    {formImage ? (
                      <SafeImage src={formImage} alt="Preview 2:3" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-xs text-turmeric-deep text-center p-2 font-title italic">
                        2:3 Ratio Preview
                      </span>
                    )}
                  </div>
                  <div className="flex-1 w-full space-y-2">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileChange}
                      className="w-full text-xs text-light-on-surface file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-turmeric file:text-emerald-ink hover:file:bg-gold-lt cursor-pointer"
                    />
                    <p className="font-label text-[11px] text-light-on-surface-variant">
                      Upload any JPG/PNG photo. The frame automatically formats to the signature 2:3 polaroid aspect ratio.
                    </p>
                  </div>
                </div>
              </div>

              {/* Chapter & Place Dropdown */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-body text-body-sm font-bold text-light-on-surface mb-1">
                    Chapter Category
                  </label>
                  <select
                    value={formChapter}
                    onChange={(e) => setFormChapter(e.target.value as 'early' | 'celebration')}
                    className="w-full rounded-lg border border-turmeric-deep bg-ivory px-3 py-2 text-light-on-surface outline-none"
                  >
                    <option value="early">Early Chapters (প্রথম দিনের স্মৃতি)</option>
                    <option value="celebration">Festivals &amp; Celebration (উৎসব ও আশীর্বাদ)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-body text-body-sm font-bold text-light-on-surface mb-1">
                    Select Place
                  </label>
                  <select
                    value={formPlace}
                    onChange={(e) => setFormPlace(e.target.value)}
                    className="w-full rounded-lg border border-turmeric-deep bg-ivory px-3 py-2 text-light-on-surface outline-none"
                  >
                    {PLACES_LIST.map((pl) => (
                      <option key={pl} value={pl}>
                        {pl}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Date & Time */}
              <div>
                <label className="block font-body text-body-sm font-bold text-light-on-surface mb-1">
                  Date &amp; Time (Automatically set, editable)
                </label>
                <input
                  type="datetime-local"
                  value={formDate}
                  onChange={(e) => setFormDate(e.target.value)}
                  className="w-full rounded-lg border border-turmeric-deep bg-ivory px-3 py-2 text-light-on-surface outline-none"
                />
              </div>

              {/* Titles in Bengali and English */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-body text-body-sm font-bold text-light-on-surface mb-1">
                    Title (Bengali) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formTitleBn}
                    onChange={(e) => setFormTitleBn(e.target.value)}
                    placeholder="যেমন: প্রথম দেখা"
                    className="w-full rounded-lg border border-turmeric-deep bg-ivory px-3 py-2 text-light-on-surface outline-none"
                  />
                </div>
                <div>
                  <label className="block font-body text-body-sm font-bold text-light-on-surface mb-1">
                    Title (English) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formTitleEn}
                    onChange={(e) => setFormTitleEn(e.target.value)}
                    placeholder="e.g. The First Chapter"
                    className="w-full rounded-lg border border-turmeric-deep bg-ivory px-3 py-2 text-light-on-surface outline-none"
                  />
                </div>
              </div>

              {/* Descriptions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-body text-body-sm font-bold text-light-on-surface mb-1">
                    Details / Description (Bengali)
                  </label>
                  <textarea
                    rows={2}
                    value={formDescBn}
                    onChange={(e) => setFormDescBn(e.target.value)}
                    placeholder="বিস্তারিত বিবরণ..."
                    className="w-full rounded-lg border border-turmeric-deep bg-ivory px-3 py-2 text-light-on-surface outline-none"
                  />
                </div>
                <div>
                  <label className="block font-body text-body-sm font-bold text-light-on-surface mb-1">
                    Details / Description (English)
                  </label>
                  <textarea
                    rows={2}
                    value={formDescEn}
                    onChange={(e) => setFormDescEn(e.target.value)}
                    placeholder="Story details..."
                    className="w-full rounded-lg border border-turmeric-deep bg-ivory px-3 py-2 text-light-on-surface outline-none"
                  />
                </div>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  disabled={savingStory}
                  className="w-full py-3 rounded-full bg-light-primary text-paper font-body text-body-md font-bold border border-gold-lt shadow-lg hover:bg-emerald-deep cursor-pointer transition-colors disabled:opacity-60"
                >
                  {savingStory
                    ? 'Saving...'
                    : editingId !== null
                      ? 'Save Story Changes'
                      : 'Save Story (Public View Across Devices)'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* POLAROID LIGHTBOX MODAL */}
      {activeStory && (
        <div
          id="storyLightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'bn' ? activeStory.titleBn : activeStory.titleEn}
          className="fixed inset-0 z-50 bg-emerald-ink/90 flex items-center justify-center p-gutter-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIdx(null);
          }}
        >
          <div className="relative w-full max-w-2xl bg-paper border-4 border-turmeric rounded-xl p-gutter-lg shadow-2xl">
            <div className="flex items-center justify-between gap-gutter-md mb-gutter-md">
              <span className="font-label text-label-sm text-light-secondary font-bold uppercase tracking-wider">
                {lang === 'bn' ? activeStory.metaBn : activeStory.metaEn}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close Polaroid viewer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-ivory-2 text-light-on-surface border border-turmeric-deep hover:bg-turmeric hover:text-emerald-ink transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="w-full aspect-[2/3] max-h-96 overflow-hidden rounded-md border-2 border-turmeric/50 bg-ivory-2 mb-gutter-md flex items-center justify-center">
              <SafeImage
                src={resolveStoryImage(activeStory.image)}
                alt={activeStory.alt || activeStory.titleEn}
                className="w-full h-full object-cover"
              />
            </div>

            <h3 className="font-headline text-headline-lg-mobile text-light-primary mb-gutter-xs">
              {lang === 'bn' ? activeStory.titleBn : activeStory.titleEn}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant mb-gutter-lg">
              {lang === 'bn' ? activeStory.descBn : activeStory.descEn}
            </p>

            <div className="flex items-center justify-between gap-gutter-md border-t border-turmeric/30 pt-gutter-md">
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((prev) =>
                    prev === null ? 0 : (prev - 1 + stories.length) % stories.length,
                  )
                }
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-ivory-2 border border-turmeric-deep text-light-on-surface font-label text-label-sm hover:bg-turmeric hover:text-emerald-ink cursor-pointer"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  chevron_left
                </span>
                <span>Prev</span>
              </button>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                {lang === 'bn'
                  ? `${toBnDigits((lightboxIdx ?? 0) + 1)} / ${toBnDigits(stories.length)}`
                  : `${(lightboxIdx ?? 0) + 1} / ${stories.length}`}
              </span>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((prev) => (prev === null ? 0 : (prev + 1) % stories.length))
                }
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-ivory-2 border border-turmeric-deep text-light-on-surface font-label text-label-sm hover:bg-turmeric hover:text-emerald-ink cursor-pointer"
              >
                <span>Next</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
