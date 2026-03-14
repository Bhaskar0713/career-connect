export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: "Full-time" | "Part-time" | "Contract" | "Remote";
  salary: string;
  posted: string;
  description: string;
  tags: string[];
  logo: string;
  featured?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "seeker" | "recruiter" | "admin";
  avatar?: string;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  status: "pending" | "reviewed" | "interview" | "offered" | "rejected";
  appliedDate: string;
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  role: string;
  experience: string;
  status: "new" | "screening" | "interview" | "offered" | "hired" | "rejected";
  appliedDate: string;
  avatar?: string;
}

export const mockJobs: Job[] = [
  {
    id: "1",
    title: "Senior Frontend Engineer",
    company: "TechFlow Inc.",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$150K - $200K",
    posted: "2 days ago",
    description: "We're looking for an experienced frontend engineer to lead our UI architecture and mentor junior developers.",
    tags: ["React", "TypeScript", "GraphQL"],
    logo: "TF",
    featured: true,
  },
  {
    id: "2",
    title: "Product Designer",
    company: "DesignCraft",
    location: "Remote",
    type: "Remote",
    salary: "$120K - $160K",
    posted: "5 days ago",
    description: "Join our design team to craft beautiful, intuitive user experiences for millions of users worldwide.",
    tags: ["Figma", "UI/UX", "Design Systems"],
    logo: "DC",
  },
  {
    id: "3",
    title: "Backend Developer",
    company: "DataSphere",
    location: "New York, NY",
    type: "Full-time",
    salary: "$140K - $180K",
    posted: "1 day ago",
    description: "Build scalable microservices and APIs that power our data analytics platform.",
    tags: ["Node.js", "PostgreSQL", "AWS"],
    logo: "DS",
    featured: true,
  },
  {
    id: "4",
    title: "DevOps Engineer",
    company: "CloudNine",
    location: "Austin, TX",
    type: "Full-time",
    salary: "$130K - $170K",
    posted: "3 days ago",
    description: "Automate infrastructure, manage CI/CD pipelines, and keep our cloud running smoothly.",
    tags: ["Kubernetes", "Docker", "Terraform"],
    logo: "CN",
  },
  {
    id: "5",
    title: "Mobile Developer",
    company: "AppWorks",
    location: "Remote",
    type: "Contract",
    salary: "$80/hr - $120/hr",
    posted: "1 week ago",
    description: "Develop cross-platform mobile apps using React Native for our portfolio of clients.",
    tags: ["React Native", "iOS", "Android"],
    logo: "AW",
  },
  {
    id: "6",
    title: "Data Scientist",
    company: "InsightAI",
    location: "Seattle, WA",
    type: "Full-time",
    salary: "$160K - $210K",
    posted: "4 days ago",
    description: "Apply ML models and statistical analysis to derive insights from large-scale datasets.",
    tags: ["Python", "TensorFlow", "SQL"],
    logo: "IA",
    featured: true,
  },
  {
    id: "7",
    title: "Marketing Manager",
    company: "GrowthLab",
    location: "Chicago, IL",
    type: "Full-time",
    salary: "$90K - $120K",
    posted: "6 days ago",
    description: "Lead our marketing team, develop brand strategies, and drive user acquisition campaigns.",
    tags: ["SEO", "Content", "Analytics"],
    logo: "GL",
  },
  {
    id: "8",
    title: "QA Engineer",
    company: "TestPilot",
    location: "Remote",
    type: "Part-time",
    salary: "$50K - $70K",
    posted: "2 weeks ago",
    description: "Ensure software quality through manual and automated testing practices.",
    tags: ["Selenium", "Cypress", "Jest"],
    logo: "TP",
  },
];

export const mockApplications: Application[] = [
  { id: "1", jobId: "1", jobTitle: "Senior Frontend Engineer", company: "TechFlow Inc.", status: "interview", appliedDate: "2026-02-28" },
  { id: "2", jobId: "3", jobTitle: "Backend Developer", company: "DataSphere", status: "reviewed", appliedDate: "2026-03-01" },
  { id: "3", jobId: "5", jobTitle: "Mobile Developer", company: "AppWorks", status: "pending", appliedDate: "2026-03-05" },
  { id: "4", jobId: "2", jobTitle: "Product Designer", company: "DesignCraft", status: "offered", appliedDate: "2026-02-20" },
  { id: "5", jobId: "7", jobTitle: "Marketing Manager", company: "GrowthLab", status: "rejected", appliedDate: "2026-02-15" },
];

export const mockCandidates: Candidate[] = [
  { id: "1", name: "Alice Chen", email: "alice@email.com", role: "Frontend Engineer", experience: "5 years", status: "interview", appliedDate: "2026-03-01" },
  { id: "2", name: "Bob Martinez", email: "bob@email.com", role: "Backend Developer", experience: "3 years", status: "new", appliedDate: "2026-03-05" },
  { id: "3", name: "Carol Singh", email: "carol@email.com", role: "Full Stack Developer", experience: "7 years", status: "offered", appliedDate: "2026-02-28" },
  { id: "4", name: "David Kim", email: "david@email.com", role: "DevOps Engineer", experience: "4 years", status: "screening", appliedDate: "2026-03-02" },
  { id: "5", name: "Eva Brown", email: "eva@email.com", role: "Data Scientist", experience: "6 years", status: "hired", appliedDate: "2026-02-20" },
  { id: "6", name: "Frank Lee", email: "frank@email.com", role: "Mobile Developer", experience: "2 years", status: "rejected", appliedDate: "2026-02-25" },
];

export const mockStats = {
  admin: {
    totalUsers: 12450,
    totalJobs: 3280,
    totalApplications: 45600,
    activeRecruiters: 890,
    newUsersThisMonth: 1240,
    revenue: "$48,500",
  },
  recruiter: {
    activeJobs: 12,
    totalApplicants: 156,
    interviewsScheduled: 8,
    offersExtended: 3,
    avgTimeToHire: "18 days",
    responseRate: "92%",
  },
  seeker: {
    appliedJobs: 5,
    savedJobs: 12,
    profileViews: 34,
    interviewInvites: 2,
    profileCompletion: 85,
  },
};
