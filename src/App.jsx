import { useCallback, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TickerBanner } from './components/TickerBanner';
import { QuickStatsStrip } from './components/QuickStatsStrip';
import { RoadTripTimeline } from './components/RoadTripTimeline';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsBubbles } from './components/SkillsBubbles';
import { AchievementsSection } from './components/AchievementsSection';
import { QuickQA } from './components/QuickQA';
import { StickerPlayground } from './components/StickerPlayground';
import { ContactSection } from './components/ContactSection';
import { EasterEgg } from './components/EasterEgg';
import { PlayfulChrome } from './components/PlayfulChrome';
import { ResumeModal } from './components/ResumeModal';
import { FloatingDock } from './components/FloatingDock';
import { QuestHUD } from './components/QuestHUD';
import { WaveDivider } from './components/Doodles';
import { fireStickerParty } from './utils/confetti';

export default function App() {
  const [sparkleCount, setSparkleCount] = useState(0);
  const [partyOpen, setPartyOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleSparkleClick = useCallback(() => {
    setSparkleCount((prev) => {
      const next = prev + 1;
      if (next >= 5) {
        fireStickerParty();
        setPartyOpen(true);
        return 0;
      }
      return next;
    });
  }, []);

  return (
    <div className="min-h-screen">
        {/* Keyboard skip link */}
        <a
          href="#main-content"
          className="sticker-sm sr-only fixed top-3 left-3 z-50 rounded-full bg-[#FFD93D] px-4 py-2 text-sm font-extrabold text-[#231942] focus:not-sr-only"
        >
          Skip to content
        </a>

        <PlayfulChrome />

        <Navbar
          onSparkleClick={handleSparkleClick}
          sparkleCount={sparkleCount}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main id="main-content">
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <TickerBanner />
          <QuickStatsStrip />

          <WaveDivider bottomColor="#EEFBF9" />
          <div className="section-tint-band bg-[#EEFBF9]">
            <RoadTripTimeline />
          </div>

          <WaveDivider topColor="#EEFBF9" bottomColor="#FFF7DC" />
          <div className="section-tint-band bg-[#FFF7DC]">
            <ProjectsSection />
          </div>

          <WaveDivider topColor="#FFF7DC" bottomColor="#F3EEFF" />
          <div className="section-tint-band bg-[#F3EEFF]">
            <SkillsBubbles />
          </div>

          <WaveDivider topColor="#F3EEFF" bottomColor="#FFF1F2" />
          <div className="section-tint-band bg-[#FFF1F2]">
            <AchievementsSection />
            <QuickQA />
          </div>

          <WaveDivider topColor="#FFF1F2" bottomColor="#FFFBF2" />
          <div className="pb-20 md:pb-24">
            <StickerPlayground />
            <ContactSection
              onSparkleClick={handleSparkleClick}
              onOpenResume={() => setResumeOpen(true)}
            />
          </div>
        </main>

        <QuestHUD />
        <FloatingDock onOpenResume={() => setResumeOpen(true)} />

        <EasterEgg
          open={partyOpen}
          onTrigger={() => setPartyOpen(true)}
          onClose={() => setPartyOpen(false)}
        />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
