import { Header } from "@/components/layout/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { useActiveSection } from "@/hooks/useActiveSection";

const Index = () => {
  const { activeSection, navigate } = useActiveSection("inicio");

  return (
    <div className="min-h-screen bg-background">
      <Header activeSection={activeSection} onNavigate={navigate} />
      <main>
        <HeroSection activeSection={activeSection} onNavigate={navigate} />
      </main>
      <footer className="relative z-10 border-t border-border/70 bg-background/95 py-4 text-center text-sm text-muted-foreground">
        powered by devFelipiSan@gmail.com
      </footer>
    </div>
  );
};

export default Index;
