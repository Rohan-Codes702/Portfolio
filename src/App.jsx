import { useState, Suspense, lazy } from "react";

// Eager-loaded (needed immediately)
import IntroScene from "./components/IntroScene.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import CustomCursor from "./components/CustomCursor.jsx";
import Background3D from "./components/Background3D.jsx";
import ProjectModal from "./components/ProjectModal.jsx";

// Lazy-loaded (below fold)
const DeveloperUniverse = lazy(() => import("./components/DeveloperUniverse.jsx"));
const Journey = lazy(() => import("./components/Journey.jsx"));
const TechConstellation = lazy(() => import("./components/TechConstellation.jsx"));
const BuildLab = lazy(() => import("./components/BuildLab.jsx"));
const Terminal = lazy(() => import("./components/Terminal.jsx"));
const AchievementWall = lazy(() => import("./components/AchievementWall.jsx"));
const DeveloperDashboard = lazy(() => import("./components/DeveloperDashboard.jsx"));
const CareerPath = lazy(() => import("./components/CareerPath.jsx"));
const Contact = lazy(() => import("./components/Contact.jsx"));
const Footer = lazy(() => import("./components/Footer.jsx"));

function SectionFallback() {
  return (
    <div
      style={{
        minHeight: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "var(--text-muted)",
        fontFamily: "var(--font-mono)",
        fontSize: 12,
        letterSpacing: "0.1em",
      }}
    >
      loading...
    </div>
  );
}

export default function App() {
  const [introComplete, setIntroComplete] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  return (
    <>
      {/* Custom Cursor — desktop only */}
      <CustomCursor />

      {/* Persistent 3D Background */}
      <Background3D />

      {/* Intro Scene — renders until dismissed */}
      {!introComplete && (
        <IntroScene onComplete={() => setIntroComplete(true)} />
      )}

      {/* Main Portfolio — fades in after intro */}
      {introComplete && (
        <div
          style={{
            animation: "introFadeIn 0.8s ease forwards",
          }}
        >
          <Navbar />

          <main>
            {/* Hero — always eager */}
            <Hero />

            <Suspense fallback={<SectionFallback />}>
              {/* Developer Universe — stats */}
              <DeveloperUniverse />

              {/* Journey Timeline */}
              <Journey />

              {/* Tech Constellation / Skills */}
              <TechConstellation />

              {/* Build Lab / Projects */}
              <BuildLab onOpenProject={setActiveProject} />

              {/* Interactive Terminal */}
              <Terminal />

              {/* Achievement Wall */}
              <AchievementWall />

              {/* How I Build — Mindset */}
             

              {/* System Dashboard */}
              <DeveloperDashboard />

              {/* Career Path */}
              <CareerPath />

              {/* Contact */}
              <Contact />

              {/* Footer */}
              <Footer />
            </Suspense>
          </main>

          {/* Project Modal — global state */}
          <ProjectModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        </div>
      )}
    </>
  );
}
