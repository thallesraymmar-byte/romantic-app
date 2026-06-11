import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { logoutAdmin, getCoupleProfile } from '../services/api';
import { Settings, Image, Music, Clock, Camera, Mail, Star, Heart, LogOut, Menu, X, Palette, Sparkles } from 'lucide-react';

// Tabs
import GeneralSettingsTab from '../components/admin/GeneralSettingsTab';
import IntroSettingsTab from '../components/admin/IntroSettingsTab';
import HeroSettingsTab from '../components/admin/HeroSettingsTab';
import MusicSettingsTab from '../components/admin/MusicSettingsTab';
import TimelineSettingsTab from '../components/admin/TimelineSettingsTab';
import GallerySettingsTab from '../components/admin/GallerySettingsTab';
import LetterSettingsTab from '../components/admin/LetterSettingsTab';
import ConstellationSettingsTab from '../components/admin/ConstellationSettingsTab';
import ReasonsSettingsTab from '../components/admin/ReasonsSettingsTab';
import ThemeSettingsTab from '../components/admin/ThemeSettingsTab';

export default function AdminDashboard() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    getCoupleProfile().then(setProfile);
  }, []);

  const handleLogout = async () => {
    await logoutAdmin();
    navigate('/admin/login');
  };

  const navItems = [
    { path: '/admin/dashboard', icon: Settings, label: 'Geral' },
    { path: '/admin/dashboard/intro', icon: Sparkles, label: 'Abertura' },
    { path: '/admin/dashboard/hero', icon: Image, label: 'Hero' },
    { path: '/admin/dashboard/music', icon: Music, label: 'Música' },
    { path: '/admin/dashboard/timeline', icon: Clock, label: 'História' },
    { path: '/admin/dashboard/gallery', icon: Camera, label: 'Galeria' },
    { path: '/admin/dashboard/letter', icon: Mail, label: 'Carta' },
    { path: '/admin/dashboard/constellation', icon: Star, label: 'Constelação' },
    { path: '/admin/dashboard/reasons', icon: Heart, label: 'Motivos' },
    { path: '/admin/dashboard/theme', icon: Palette, label: 'Tema' },
  ];

  const NavLinks = () => (
    <>
      {navItems.map((item) => {
        const isActive = location.pathname === item.path || (location.pathname === '/admin/dashboard/' && item.path === '/admin/dashboard');
        return (
          <Link
            key={item.path}
            to={item.path}
            onClick={() => setIsMobileMenuOpen(false)}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-sans ${
              isActive 
                ? 'bg-romantic-wine text-white shadow-md' 
                : 'text-gray-600 hover:bg-romantic-rose/10 hover:text-romantic-wine'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </Link>
        );
      })}
    </>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden bg-white border-b border-gray-200 p-4 flex items-center justify-between sticky top-0 z-50">
        <h1 className="font-serif text-xl text-romantic-wine font-bold">Painel</h1>
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed md:sticky top-0 left-0 h-screen w-64 bg-white border-r border-gray-200 z-40 transform transition-transform duration-300 ease-in-out flex flex-col
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6 hidden md:block border-b border-gray-100">
          <h1 className="font-serif text-2xl text-romantic-wine font-bold">Painel</h1>
          <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider font-sans">Administração</p>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          <NavLinks />
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full text-left text-red-600 hover:bg-red-50 rounded-xl transition-colors font-sans font-medium"
          >
            <LogOut className="w-5 h-5" />
            Sair
          </button>
        </div>
      </aside>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-30 md:hidden backdrop-blur-sm"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto w-full max-w-4xl mx-auto pb-24 md:pb-8">
        {profile ? (
          <div className="glass-panel p-6 md:p-8 bg-white/80">
            <Routes>
              <Route path="/" element={<GeneralSettingsTab profile={profile} onUpdate={setProfile} />} />
              <Route path="/intro" element={<IntroSettingsTab profile={profile} onUpdate={setProfile} />} />
              <Route path="/hero" element={<HeroSettingsTab profile={profile} onUpdate={setProfile} />} />
              <Route path="/music" element={<MusicSettingsTab profile={profile} onUpdate={setProfile} />} />
              <Route path="/timeline" element={<TimelineSettingsTab profile={profile} />} />
              <Route path="/gallery" element={<GallerySettingsTab profile={profile} onUpdate={setProfile} />} />
              <Route path="/letter" element={<LetterSettingsTab profile={profile} onUpdate={setProfile} />} />
              <Route path="/constellation" element={<ConstellationSettingsTab profile={profile} onUpdate={setProfile} />} />
              <Route path="/reasons" element={<ReasonsSettingsTab profile={profile} onUpdate={setProfile} />} />
              <Route path="/theme" element={<ThemeSettingsTab profile={profile} onUpdate={setProfile} />} />
            </Routes>
          </div>
        ) : (
          <div className="flex justify-center items-center h-64">
            <div className="w-8 h-8 border-4 border-romantic-wine/30 border-t-romantic-wine rounded-full animate-spin" />
          </div>
        )}
      </main>
    </div>
  );
}
