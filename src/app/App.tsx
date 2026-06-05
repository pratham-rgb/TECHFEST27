import { Hero } from "./components/hero";
import { About } from "./components/about";
import { Events } from "./components/events";
import { Stats } from "./components/stats";
import { Footer } from "./components/footer";
import { Navigation } from "./components/navigation";

export default function App() {
  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden">
      {/* Animated background grid */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] opacity-30" />
      
      <Navigation />
      <Hero />
      <About />
      <Stats />
      <Events />
      <Footer />
    </div>
  );
}
