import Main from '../layouts/Main';
import HeroBannerDetails from '../components/HeroBannerDetails';
import java_banner from '../assets/images/java_banner.png';
import spring_banner from '../assets/images/spring_banner.png';
import react_banner from '../assets/images/react_banner.png';
import css_banner from '../assets/images/css_banner.png';
import angular_banner from '../assets/images/angular_banner.png';
import { fetchSkills } from '../api/services';
import type { Skill, SkillDetail } from '../types/skils';
import { useEffect, useState } from 'react';
import HeroBanner from '../components/HeroBanner';


const Skill = () => {


  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const images = [java_banner, spring_banner, react_banner, css_banner, angular_banner]

  useEffect(() => {
    const loadSkills = async () => {
      try {
        const data = await fetchSkills();
        setSkills(data);
      } catch (error) {
        console.error('Error al cargar habilidades:', error);
      } finally {
        setLoading(false);
      }
    };
    loadSkills();
  }, []);


  return (
    <Main>
      <HeroBanner title='My Job Experience' description='Scroll through my career timeline to see the different positions I ve worked in over the years.' />
      {skills.map((skill: Skill, index: number) => (
        <HeroBannerDetails
          title={skill.name}
          description={skill.description}
          image={images[index] ?? ''}
          items={skill.skillDetails.map((detail: SkillDetail) => detail.description)}
          justify='center'
          isExpanded={expandedIndex === index}
          onExpand={() => setExpandedIndex(expandedIndex === index ? null : index)}
        />
      ))}
    </Main>
  );
};

export default Skill;
