import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AddPhotoModal } from './components/AddPhotoModal';
import { BookingModal } from './components/BookingModal';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LightboxModal } from './components/LightboxModal';
import { PressSection } from './components/PressSection';
import { ProfileEditorModal } from './components/ProfileEditorModal';
import { SeriesSection } from './components/SeriesSection';
import {
  INITIAL_PHOTOS,
  INITIAL_PRESS,
  INITIAL_PROFILE,
  INITIAL_SERIES,
} from './data/initialPortfolio';
import { PhotoCategory, PhotoItem, PhotographerProfile } from './types/portfolio';

const STORAGE_KEYS = {
  photos: 'portfolio_photos_v1',
  profile: 'portfolio_profile_v1',
};

export default function App() {
  const [profile, setProfile] = useState<PhotographerProfile>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.profile);
      return saved ? { ...INITIAL_PROFILE, ...JSON.parse(saved) } : INITIAL_PROFILE;
    } catch {
      return INITIAL_PROFILE;
    }
  });

  const [photos, setPhotos] = useState<PhotoItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.photos);
      return saved ? JSON.parse(saved) : INITIAL_PHOTOS;
    } catch {
      return INITIAL_PHOTOS;
    }
  });

  const [activeCategory, setActiveCategory] = useState<PhotoCategory>('Todas');
  const [lightboxPhotoId, setLightboxPhotoId] = useState<string | null>(null);
  const [isAddPhotoOpen, setIsAddPhotoOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
      document.title = `${profile.name} — Portafolio Fotográfico`;
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.photos, JSON.stringify(photos));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [photos]);

  const handleAddPhoto = (newPhoto: PhotoItem) => {
    setPhotos((prev) => [newPhoto, ...prev]);
    setActiveCategory('Todas');
  };

  const handleDeletePhoto = (id: string) => {
    setPhotos((prev) => {
      const remaining = prev.filter((item) => item.id !== id);
      if (lightboxPhotoId === id) {
        setLightboxPhotoId(null);
      }
      return remaining;
    });
  };

  const handleExploreSeries = (category: PhotoCategory) => {
    setActiveCategory(category);
    const galleryEl = document.getElementById('galeria');
    galleryEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResetAll = () => {
    setProfile(INITIAL_PROFILE);
    setPhotos(INITIAL_PHOTOS);
    setActiveCategory('Todas');
    try {
      localStorage.removeItem(STORAGE_KEYS.profile);
      localStorage.removeItem(STORAGE_KEYS.photos);
    } catch {
      // Ignore storage errors
    }
  };

  const visiblePhotos =
    activeCategory === 'Todas'
      ? photos
      : photos.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#050505] text-[#F4F4F5]">
      <Header
        brandName={profile.name}
        onOpenBooking={() => setIsBookingOpen(true)}
      />

      <main>
        <Hero
          profile={profile}
          totalWorks={photos.length}
          onOpenEditor={() => setIsEditorOpen(true)}
        />

        <GallerySection
          photos={photos}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onOpenLightbox={(id) => setLightboxPhotoId(id)}
          onOpenAddPhoto={() => setIsAddPhotoOpen(true)}
        />

        <SeriesSection
          series={INITIAL_SERIES}
          onExploreSeries={handleExploreSeries}
        />

        <AboutSection
          profile={profile}
          onOpenEditor={() => setIsEditorOpen(true)}
          onOpenBooking={() => setIsBookingOpen(true)}
        />

        <PressSection
          press={INITIAL_PRESS}
          onOpenBooking={() => setIsBookingOpen(true)}
        />
      </main>

      <Footer
        profile={profile}
        onOpenBooking={() => setIsBookingOpen(true)}
      />

      <LightboxModal
        photos={visiblePhotos}
        activePhotoId={lightboxPhotoId}
        onClose={() => setLightboxPhotoId(null)}
        onSelectPhoto={(id) => setLightboxPhotoId(id)}
        onDeletePhoto={handleDeletePhoto}
      />

      <AddPhotoModal
        isOpen={isAddPhotoOpen}
        onClose={() => setIsAddPhotoOpen(false)}
        onAddPhoto={handleAddPhoto}
      />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        profile={profile}
      />

      <ProfileEditorModal
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        profile={profile}
        onSaveProfile={setProfile}
        onResetAll={handleResetAll}
      />
    </div>
  );
}
