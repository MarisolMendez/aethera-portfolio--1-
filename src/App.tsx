import VideoBackground from "./components/VideoBackground";
import Hero from "./components/Hero";
import Studio from "./components/Studio";
import About from "./components/About";
import Contact from "./components/Contact";

export default function App() {
  return (
    <div className="relative min-h-screen w-full">
      <VideoBackground />
      <div className="relative z-10">
        <Hero />
        <Studio />
        <About />
        <Contact />
      </div>
    </div>
  );
}
