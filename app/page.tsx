import { HeroSection } from '@/components/sections/HeroSection';
import { AuthorSection } from '@/components/sections/AuthorSection';
import { WritingsSection } from '@/components/sections/WritingsSection';
import { QuoteSection } from '@/components/sections/QuoteSection';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <AuthorSection />
      <WritingsSection />
      <QuoteSection />
      <Footer />
    </main>
  );
}
