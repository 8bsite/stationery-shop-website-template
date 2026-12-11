import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Shelves from '@/components/sections/Shelves';
import Paper from '@/components/sections/Paper';
import Arrivals from '@/components/sections/Arrivals';
import Makers from '@/components/sections/Makers';
import Press from '@/components/sections/Press';
import Club from '@/components/sections/Club';
import Evenings from '@/components/sections/Evenings';
import Faq from '@/components/sections/Faq';
import Visit from '@/components/sections/Visit';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main">
        <Opening />
        <Shelves />
        <Paper />
        <Arrivals />
        <Makers />
        <Press />
        <Club />
        <Evenings />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
