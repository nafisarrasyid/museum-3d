import React, { useState } from 'react'
import { LanguageProvider } from './i18n/LanguageContext'
import LanguageSelector from './components/LanguageSelector'
import MusicPlayer from './components/MusicPlayer'
import HeroSection from './components/HeroSection'
import MistTransition from './components/MistTransition'
import TaiwanInfoSection from './components/TaiwanInfoSection'
import ExploreSection from './components/ExploreSection'
import ParticleField from './components/ParticleField'
import Footer from './components/Footer'
import MuseumDetail from './components/MuseumDetail'
import CollectionGallery from './components/CollectionGallery'
import ArtifactDetail from './components/ArtifactDetail'
import { museums } from './data/museumData'
import './App.css'

function App() {
  const [activeView, setActiveView] = useState('home'); // 'home', 'detail', 'gallery', 'artifactDetail'
  const [selectedMuseumId, setSelectedMuseumId] = useState(null);
  const [selectedArtifact, setSelectedArtifact] = useState(null);

  const selectedMuseum = museums.find(m => m.id === selectedMuseumId);

  const handleScrollToMuseums = () => {
    document.getElementById('explore-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectMuseum = (museumId) => {
    setSelectedMuseumId(museumId);
    setActiveView('detail');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleExploreMore = () => {
    setActiveView('gallery');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleBackToHome = () => {
    setActiveView('home');
    setSelectedMuseumId(null);
    setSelectedArtifact(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleBackToDetail = () => {
    setActiveView('detail');
    setSelectedArtifact(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleBackToGallery = () => {
    setActiveView('gallery');
    setSelectedArtifact(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleSelectArtifact = (artifact) => {
    setSelectedArtifact(artifact);
    setActiveView('artifactDetail');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <LanguageProvider>
      <div className="app">
        <ParticleField />
        <main className="main-content">
          {activeView === 'home' && (
            <>
              <HeroSection onScrollToMuseums={handleScrollToMuseums} />
              <MistTransition />
              <TaiwanInfoSection />
              <MistTransition />
              <div id="explore-section">
                <ExploreSection onSelectMuseum={handleSelectMuseum} />
              </div>
              <MistTransition />
              <Footer />
            </>
          )}

          {activeView === 'detail' && selectedMuseum && (
            <MuseumDetail
              museum={selectedMuseum}
              onExploreMore={handleExploreMore}
              onBack={handleBackToHome}
            />
          )}

          {activeView === 'gallery' && selectedMuseum && (
            <CollectionGallery
              museum={selectedMuseum}
              onBack={handleBackToDetail}
              onSelectArtifact={handleSelectArtifact}
            />
          )}

          {activeView === 'artifactDetail' && selectedMuseum && selectedArtifact && (
            <ArtifactDetail
              artifact={selectedArtifact}
              museum={selectedMuseum}
              onBack={handleBackToGallery}
            />
          )}
        </main>

        {/* Fixed bottom controls */}
        <MusicPlayer />
        <LanguageSelector />
      </div>
    </LanguageProvider>
  )
}

export default App
