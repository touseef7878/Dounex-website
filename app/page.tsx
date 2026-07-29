import TabNav from '@/app/components/TabNav';
import Hero from '@/app/components/Hero';
import Services from '@/app/components/Services';
import Projects from '@/app/components/Projects';
import Team from '@/app/components/Team';
import FYP from '@/app/components/FYP';
import Contact from '@/app/components/Contact';
import Footer from '@/app/components/Footer';

export default function Home() {
  return (
    <>
      <TabNav />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Team />
        <FYP />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
