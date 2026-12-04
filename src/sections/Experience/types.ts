export type ExperienceJob = {
  account?: ExperienceAccount;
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

type ExperienceAccount = {
  after: string;
  before: string;
  handle: string;
};

type ExperienceModule = {
  items: string[];
  title: string;
};
