import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CursorGlow from "./components/CursorGlow";
import ParticlesBackground from "./components/ParticlesBackground";
import LoadingScreen from "./components/LoadingScreen";
import ProfileUploadModal from "./components/ProfileUploadModal";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [avatar, setAvatar] = useState<string | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  // Load saved avatar on initial mount
  useEffect(() => {
    const savedAvatar = localStorage.getItem("dharshan_avatar");
    if (savedAvatar) {
      setAvatar(savedAvatar);
    }
  }, []);

  const handleSaveAvatar = (base64: string) => {
    setAvatar(base64);
    localStorage.setItem("dharshan_avatar", base64);
  };

  const handleResetAvatar = () => {
    setAvatar(null);
    localStorage.removeItem("dharshan_avatar");
  };

  return (
    <>
      {isLoading ? (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      ) : (
        <div className="relative min-h-screen text-brand-black bg-cream-50 overflow-hidden transition-opacity duration-700 animate-fadeIn">
          {/* Animated Ambient Elements */}
          <ParticlesBackground />
          <CursorGlow />

          {/* Navigation */}
          <Navbar />

          {/* Page content sections */}
          <main className="relative z-10">
            <Hero
              avatar={avatar}
              onOpenUploadModal={() => setIsUploadModalOpen(true)}
            />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Contact />
          </main>

          {/* Page Footer */}
          <Footer />

          {/* Crop Profile Upload Modal Overlay */}
          <ProfileUploadModal
            isOpen={isUploadModalOpen}
            onClose={() => setIsUploadModalOpen(false)}
            onSave={handleSaveAvatar}
            onReset={handleResetAvatar}
          />
        </div>
      )}
    </>
  );
}

export default App;
