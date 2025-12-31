import { fetchExperience } from '../api/services';
import Main from '../layouts/Main';
import { useEffect, useState } from 'react';
import type { Experience } from '../types/experience';
import TimelineMiddle from '../components/TimelineMiddle';
import HeroBanner from '../components/HeroBanner';

const Home = () => {

  const [experience, setExperience] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadsExperience = async () => {
      try {
        const data = await fetchExperience();
        setExperience(data);
      } catch (error) {
        console.error('Error loading experiences', error);
      } finally {
        setLoading(false);
      }
    };
    loadsExperience();
  }, [])

  return (
    <Main>
      <HeroBanner title='My Job Experience' description='Scroll through my career timeline to see the different positions I ve worked in over the years.' />
      {!loading && experience && (
        <TimelineMiddle
          steps={experience}
        />
      )}
    </Main>
  );
};

export default Home;
