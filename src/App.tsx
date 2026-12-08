import { useState } from 'react';
import { EnvelopeDoorIntro } from './components/EnvelopeDoorIntro';
import { PetalBackdrop } from './components/PetalBackdrop';
import { AmbientMusicToggle } from './components/AmbientMusicToggle';
import { HeroInvitationCard } from './components/HeroInvitationCard';
import { PullToRevealScroll } from './components/PullToRevealScroll';
import { WeddingFestivities } from './components/WeddingFestivities';
import { OurStoryGallery } from './components/OurStoryGallery';
import { HowToReach } from './components/HowToReach';
import { BlessingsAndRsvp } from './components/BlessingsAndRsvp';

export function App() {
  const [doorOpen, setDoorOpen] = useState(false);

  return (
    <div className="relative min-h-screen silk-paper-bg overflow-x-hidden">
      {/* Opening Double-Door Reveal */}
      <EnvelopeDoorIntro isOpen={doorOpen} onOpen={() => setDoorOpen(true)} />

      {/* Gentle Floating Rose Petals */}
      <PetalBackdrop />

      {/* Floating Audio Toggle */}
      <AmbientMusicToggle />

      {/* Main Invitation Flow */}
      <main
        className={`relative z-20 transition-opacity duration-700 ${
          doorOpen ? 'opacity-100' : 'opacity-0 pointer-events-none h-screen overflow-hidden'
        }`}
      >
        <HeroInvitationCard />
        <PullToRevealScroll />
        <WeddingFestivities />
        <OurStoryGallery />
        <HowToReach />
        <BlessingsAndRsvp />
      </main>
    </div>
  );
}

export default App;
