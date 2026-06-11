import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play, Pause, Heart } from 'lucide-react';
import { getCoupleProfile, getMemories, getGalleryPhotos, getLoveReasons } from '../services/api';

// Components
import HeroSection from '../components/public/HeroSection';
import MusicPlayer from '../components/public/MusicPlayer';
import TimeCounter from '../components/public/TimeCounter';
import TimelineSection from '../components/public/TimelineSection';
import GallerySection from '../components/public/GallerySection';
import LoveLetterSection from '../components/public/LoveLetterSection';
import ConstellationSection from '../components/public/ConstellationSection';
import ReasonsSection from '../components/public/ReasonsSection';
import FinalSection from '../components/public/FinalSection';
import PremiumMusicCard from '../components/public/PremiumMusicCard';
import { FloatingHearts, SoftParticles, RomanticGlow } from '../components/public/RomanticEffects';
import IntroScreen from '../components/public/IntroScreen';

export default function PublicSite() {
  const [profile, setProfile] = useState(null);
  const [memories, setMemories] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [reasons, setReasons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showIntroOverlay, setShowIntroOverlay] = useState(true);

  // Music state
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profData, memData, photoData, reasonData] = await Promise.all([
          getCoupleProfile(),
          getMemories(),
          getGalleryPhotos(),
          getLoveReasons()
        ]);
        setProfile(profData);
        setMemories(memData);
        setPhotos(photoData);
        setReasons(reasonData);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (profile?.music_url && !audioRef.current) {
      audioRef.current = new Audio(profile.music_url);
      audioRef.current.loop = true;
    }
  }, [profile?.music_url]);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log('Autoplay blocked', e));
    }
    setIsPlaying(!isPlaying);
  };

  const handleStartIntro = async () => {
    console.log('Intro clicked');
    console.log('Profile:', profile);
    console.log('Gallery:', photos);
    console.log('Memories:', memories);
    console.log('Reasons:', reasons);
    
    setShowIntroOverlay(false);

    if (audioRef.current && profile?.music_url) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.warn('Audio play blocked or failed:', error);
        setIsPlaying(false);
      }
    }
  };

  const safeProfile = profile || {};
  const safeMemories = Array.isArray(memories) ? memories : [];
  const safePhotos = Array.isArray(photos) ? photos : [];
  const safeReasons = Array.isArray(reasons) ? reasons : [];

  const handleStartStory = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-romantic-cream flex flex-col items-center justify-center">
        <Heart className="w-12 h-12 text-romantic-wine animate-pulse mb-4" />
        <p className="font-serif text-romantic-wine text-xl italic">Carregando nossa história...</p>
      </div>
    );
  }

  if (!profile) return null;

  const themePresetMode = safeProfile.theme_preset?.includes('light') || safeProfile.theme_preset?.includes('white') || safeProfile.theme_preset?.includes('champagne') || safeProfile.theme_preset?.includes('rosa') || safeProfile.theme_preset?.includes('jardim') ? 'light' : 'dark';
  const effectiveThemeMode = safeProfile.theme_mode || themePresetMode;

  const themeStyles = {
    '--primary-color': safeProfile.primary_color || '#D29197',
    '--secondary-color': safeProfile.secondary_color || '#803445',
    '--accent-color': safeProfile.accent_color || '#F8C8DC',
    '--heading-font': safeProfile.heading_font ? `"${safeProfile.heading_font}", serif` : '"Playfair Display", serif',
    '--body-font': safeProfile.body_font ? `"${safeProfile.body_font}", sans-serif` : '"Inter", sans-serif',
    ...(safeProfile.text_heading_color && { '--text-heading': safeProfile.text_heading_color }),
    ...(safeProfile.text_main_color && { '--text-main': safeProfile.text_main_color }),
    ...(safeProfile.text_muted_color && { '--text-muted': safeProfile.text_muted_color }),
    ...(safeProfile.button_bg_color && { '--button-bg': safeProfile.button_bg_color }),
    ...(safeProfile.button_text_color && { '--button-text': safeProfile.button_text_color }),
    ...(safeProfile.card_bg_color && { '--bg-card': safeProfile.card_bg_color }),
    ...(safeProfile.border_color && { '--border-color': safeProfile.border_color }),
  };

  const bgStyle = safeProfile.background_image_url 
    ? { backgroundImage: `url(${safeProfile.background_image_url})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }
    : {};

  return (
    <div style={{ ...themeStyles, ...bgStyle }} className={`app theme-${effectiveThemeMode} bg-theme-bg text-theme-text min-h-screen overflow-x-hidden selection:bg-theme-accent selection:text-white relative`}>
      
      {/* Background Overlay */}
      {safeProfile.background_image_url && (
        <div 
          className="absolute inset-0 z-0 pointer-events-none" 
          style={{ 
            backgroundColor: effectiveThemeMode === 'dark' ? '#000000' : '#ffffff',
            opacity: safeProfile.background_overlay_opacity ?? 0.4
          }} 
        />
      )}
      
      {safeProfile.show_romantic_glow && <RomanticGlow />}
      {safeProfile.show_soft_particles && <SoftParticles />}
      {safeProfile.show_floating_hearts && <FloatingHearts />}
      
      <ErrorBoundary>
        <main className="site-content relative z-10">
          {safeProfile.music_url && safeProfile.show_floating_music_button && (
            <MusicPlayer isPlaying={isPlaying} toggleMusic={toggleMusic} />
          )}

          <HeroSection profile={safeProfile} onStart={handleStartStory} />
      
          <div className={`relative z-10 ${safeProfile.background_style === 'solid' ? 'bg-theme-bg' : safeProfile.background_style === 'stars' ? 'bg-[#1a1a2e] text-white' : 'bg-gradient-to-b from-theme-bg via-theme-card to-theme-bg'}`}>
            
            {safeProfile.music_url && (
              <div className="py-16 px-4">
                <PremiumMusicCard 
                  profile={safeProfile} 
                  globalIsPlaying={isPlaying} 
                  globalToggleMusic={toggleMusic} 
                  audioRef={audioRef} 
                />
              </div>
            )}

            <TimeCounter startDate={safeProfile.start_date} />
            <TimelineSection memories={safeMemories} />
            <GallerySection photos={safePhotos} profile={safeProfile} />
            <LoveLetterSection letter={safeProfile.love_letter} />
            <ConstellationSection profile={safeProfile} />
            <ReasonsSection reasons={safeReasons} profile={safeProfile} />
            <FinalSection profile={safeProfile} />
          </div>
        </main>
      </ErrorBoundary>

      {safeProfile.intro_enabled !== false && showIntroOverlay && (
        <IntroScreen profile={safeProfile} onStart={handleStartIntro} />
      )}
    </div>
  );
}

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error('Public site crashed:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: '100vh', padding: 24, background: '#111', color: '#fff', position: 'relative', zIndex: 99999 }}>
          <h1>Erro ao carregar o site</h1>
          <p>Verifique o console para detalhes.</p>
          <pre style={{ overflowX: 'auto', background: '#222', padding: 16, marginTop: 16 }}>{String(this.state.error)}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}
