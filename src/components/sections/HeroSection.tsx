import heroImage from "@/assets/hero-dental.jpg";
import { DynamicContentCard } from "@/components/content/DynamicContentCard";
import { TestimonialSwiper } from "@/components/testimonials/TestimonialSwiper";
import type { MenuKey } from "@/types/menu";

interface HeroSectionProps {
  activeSection: MenuKey;
  onNavigate: (key: MenuKey) => void;
}

export function HeroSection({ activeSection, onNavigate }: HeroSectionProps) {
  return (
    <section className="relative min-h-screen w-full" aria-label="Conteúdo principal">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Consultório moderno da Provietti Odontologia"
          className="h-full w-full object-cover"
          loading="eager"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-background/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] w-full flex-col pb-8 pt-24 md:min-h-[calc(100vh-5rem)] md:pt-28 lg:pt-32">
        <div className="flex flex-1 flex-col items-center gap-6 lg:gap-8">
          {/* Dynamic content card */}
          <DynamicContentCard activeSection={activeSection} onNavigate={onNavigate} />

          {/* Testimonials — always visible during navigation */}
          <TestimonialSwiper />
        </div>
      </div>
    </section>
  );
}
