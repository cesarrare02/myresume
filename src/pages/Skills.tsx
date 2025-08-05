import Main from '../layouts/Main';
import HeroBannerDetails from '../components/HeroBannerDetails';
import java_banner from '../assets/images/java_banner.png';
import { fetchSkills } from '../api/services';
import type { Skill, SkillDetail } from '../types/skils';
import { useEffect, useState } from 'react';


const Skill = () => {


  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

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
      {skills.map((skill: Skill) => (
        <HeroBannerDetails
          title={skill.name}
          description={skill.description}
          image={java_banner}
          items={skill.skillDetails.map((detail: SkillDetail) => detail.description)}
          justify='center'
        />
      ))}
    </Main>
  );
};

export default Skill;
