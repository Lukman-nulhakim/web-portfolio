export interface Skill {
  name: string;
  icon: string;
  color: string;
  border: string;
  text: string;
}

export interface Experience {
  title: string;
  company: string;
  date: string;
  type: string;
  typeClass: string;
  description: string;
  achievements: string[];
}

export interface Project {
  title: string;
  desc: string;
  image: string;
  tech: string[];
  live: string;
  github: string;
}
