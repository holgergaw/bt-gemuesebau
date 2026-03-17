import Hero from '../components/Hero';
import Intro from '../components/Intro';
import USPGrid from '../components/USPGrid';
import DeepDive from '../components/DeepDive';
import Products from '../components/Products';
import ReviewsMarquee from '../components/ReviewsMarquee';
import InstagramGallery from '../components/InstagramGallery';

const Home = () => {
  return (
    <main>
      <Hero />
      <Intro />
      <USPGrid />
      <DeepDive />
      <Products />
      <ReviewsMarquee />
      <InstagramGallery />
    </main>
  );
};

export default Home;
