import Hero from '../components/Hero';
import VideoProfile from '../components/VideoProfile';
import ProductShowcase from '../components/ProductShowcase';
import { ArticlePreview, CertPreview, ContactCTA, MediaSection, QualityEditorial } from '../components/Sections';

export default function Home() {
  return (
    <>
      <Hero />
      <VideoProfile />
      <ProductShowcase />
      <QualityEditorial />
      <MediaSection />
      <CertPreview />
      <ArticlePreview />
      <ContactCTA />
    </>
  );
}
