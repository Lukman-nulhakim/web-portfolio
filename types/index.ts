import { ReactNode } from "react";

export interface Skill {
  name: string;
  icon: ReactNode | string;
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

export interface ProjectImage {
  url: string;
  caption?: string;
}

export interface Project {
  title: string;
  desc: string;
  image?: string;
  images?: ProjectImage[];
  icon?: ReactNode;
  tech: string[];
  live?: string;
  github?: string;
  category: "Enterprise" | "Freelance";
}
