import Main from '../layouts/Main';
import HeroBanner from '../components/HeroBanner';
import ExpandableBanner from '../components/ExpandableHero';
import HeroBannerDetails from '../components/HeroBannerDetails';
import java_banner from '../assets/images/java_banner.png';

const Skill = () => {
  return (
    <Main>
      <HeroBannerDetails
        title="Desarrollador Frontend"
        description="Experience working with Java for more than 10+ implementing blablablablabla"
        image={java_banner}
        items={['React', 'TypeScript', 'CSS', 'Tailwind', 'Next.js']}
      />
    </Main>
  );
};

export default Skill;
