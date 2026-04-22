import Navigation  from './components/Navigation';
import Hero        from './components/Hero';
import Marquee     from './components/Marquee';
import Problems    from './components/Problems';
import WhyMe       from './components/WhyMe';
import WorkWithMe  from './components/WorkWithMe';
import SoloCompare from './components/SoloCompare';
import Testimonials from './components/Testimonials';
import Contact     from './components/Contact';
import Footer      from './components/Footer';

const m1 = ['Nigerian Content Creator','Brand Partnerships','Authentic Voice','Cultural Storytelling','50K+ Followers','3M+ Views'];
// const m2 = ['Sponsored Content','Community Building','Long-Term Collabs','Event Appearances','96% Retention','Northern Nigeria'];

export default function App() {
  return (
    <div style={{ minHeight:'100vh', background:'var(--cream)' }}>
      <Navigation />
      <Hero />
      <Marquee items={m1} dark />
      <Problems />
      {/* <Marquee items={m2} dark={false} reverse /> */}
      <WhyMe />
      <WorkWithMe />
      <SoloCompare />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}