export type ExperienceJob = {
  company: string;
  highlights: string[];
  location: string;
  modules?: ExperienceModule[];
  overview?: string;
  period: string;
  role: string;
  summary: string;
};

export type JobProps = {
  index: number;
  job: ExperienceJob;
};

type ExperienceModule = {
  items: string[];
  title: string;
};
