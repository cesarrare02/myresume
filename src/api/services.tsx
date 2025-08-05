

const API_EXPERIENCE = import.meta.env.VITE_API_EXPERIENCE as string;
const API_SKILLS = import.meta.env.VITE_API_SKILLS as string;

if (!API_EXPERIENCE || !API_SKILLS) {
  throw new Error("Las variables de entorno para los servicios no están definidas.");
}

export const fetchExperience = async (): Promise<any> => {
  const response = await fetch(API_EXPERIENCE);
  if (!response.ok) throw new Error('Error al obtener experiencia');
  return response.json();
};

export const fetchSkills = async (): Promise<any> => {
  const response = await fetch(API_SKILLS);
  if (!response.ok) throw new Error('Error al obtener habilidades');
  return response.json();
};
