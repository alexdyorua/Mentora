export interface Mentor {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  rating: number;
  pricePerSession: number;
  avatar: string;
  experience: string;
}

export const mentors: Mentor[] = [
  {
    id: "1",
    name: "Alex Chen",
    specialty: "Blockchain Development",
    bio: "Senior Solana developer with 5+ years building DeFi protocols. Former Serum Labs engineer.",
    rating: 4.9,
    pricePerSession: 0.5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    experience: "5+ years"
  },
  {
    id: "2",
    name: "Sarah Kim",
    specialty: "Product Design",
    bio: "UX/UI designer specializing in Web3 interfaces. Designed for top DeFi protocols on Solana.",
    rating: 4.8,
    pricePerSession: 0.3,
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    experience: "4+ years"
  },
  {
    id: "3",
    name: "Marcus Rodriguez",
    specialty: "Growth & Marketing",
    bio: "Growth hacker who scaled 3 Web3 startups from 0 to 100k+ users. Expert in tokenomics and community building.",
    rating: 4.7,
    pricePerSession: 0.4,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    experience: "6+ years"
  },
  {
    id: "4",
    name: "Emily Zhang",
    specialty: "Smart Contract Security",
    bio: "Security researcher and auditor. Audited $500M+ in smart contracts. Solana security specialist.",
    rating: 5.0,
    pricePerSession: 0.8,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    experience: "7+ years"
  }
];
