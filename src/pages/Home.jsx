import HeroSection from '../components/home/HeroSection';
import CategorySection from '../components/home/CategorySection';
import TrendingSection from '../components/home/TrendingSection';
import HomeSections from '../components/home/HomeSections';
import ShapeCarousel from '../components/home/ShapeCarousel';
import Footer from '../components/layout/Footer';

export default function Home() {
  return (
    <div className="flex-1">
      <HeroSection />
      <CategorySection />
      <TrendingSection />
      <HomeSections />
      <ShapeCarousel />
      <Footer />
    </div>
  );
}
