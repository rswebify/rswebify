export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: "website" | "marketing" | "branding" | "software" | "mobile" | "business";
}

export interface Industry {
  id: string;
  title: string;
  icon: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  industry: string;
  image: string;
  results: string;
  technologies: string[];
  summary: string;
}

export interface Message {
  role: "user" | "model";
  content: string;
  timestamp: string;
}

export interface ChatbotPersona {
  id: "pro" | "flash" | "lite";
  name: string;
  role: string;
  description: string;
  avatarColor: string;
  features: string[];
}
