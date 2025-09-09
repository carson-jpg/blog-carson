// Blog data structure
import travelImage from "@/assets/travel-post.jpg";
import techImage from "@/assets/tech-post.jpg";
import lifestyleImage from "@/assets/lifestyle-post.jpg";

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'travel' | 'technology' | 'lifestyle' | 'personal-growth';
  image: string;
  publishDate: string;
  readTime: string;
  author: {
    name: string;
    avatar: string;
  };
  featured?: boolean;
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Discovering Hidden Gems: My Journey Through the Swiss Alps",
    excerpt: "Exploring the breathtaking landscapes and charming villages nestled in the heart of Switzerland. A journey that changed my perspective on nature and adventure.",
    content: "The Swiss Alps have always been a dream destination for me. From the moment I stepped off the train in Interlaken, I knew this would be an unforgettable adventure...",
    category: "travel",
    image: travelImage,
    publishDate: "March 15, 2024",
    readTime: "8 min read",
    author: {
      name: "Meshack Isava Carson",
      avatar: "/assets/author-photo.jpg"
    },
    featured: true,
    tags: ["travel", "adventure", "photography", "mountains"]
  },
  {
    id: "2",
    title: "The Future of Web Development: Embracing Modern JavaScript Frameworks",
    excerpt: "An in-depth look at how React, Vue, and other modern frameworks are shaping the future of web development and what developers need to know.",
    content: "Web development has evolved dramatically over the past decade. From jQuery to modern frameworks like React and Vue.js, the landscape continues to shift...",
    category: "technology",
    image: techImage,
    publishDate: "March 10, 2024",
    readTime: "12 min read",
    author: {
      name: "Meshack Isava Carson",
      avatar: "/assets/author-photo.jpg"
    },
    featured: true,
    tags: ["javascript", "react", "web development", "programming"]
  },
  {
    id: "3",
    title: "Creating a Mindful Morning Routine That Actually Works",
    excerpt: "How I transformed chaotic mornings into peaceful, productive starts to my day. Simple strategies that anyone can implement.",
    content: "For years, my mornings were a blur of rushed coffee, frantic email checking, and the constant feeling of being behind...",
    category: "lifestyle",
    image: lifestyleImage,
    publishDate: "March 5, 2024",
    readTime: "6 min read",
    author: {
      name: "Meshack Isava Carson",
      avatar: "/assets/author-photo.jpg"
    },
    featured: false,
    tags: ["wellness", "productivity", "mindfulness", "routine"]
  },
  {
    id: "4",
    title: "Building Resilience: Lessons from Challenging Times",
    excerpt: "Personal insights on developing mental strength and bouncing back from setbacks. A guide to building lasting resilience.",
    content: "Resilience isn't something we're born with—it's a skill we develop through experience and intentional practice...",
    category: "personal-growth",
    image: lifestyleImage,
    publishDate: "February 28, 2024",
    readTime: "10 min read",
    author: {
      name: "Meshack Isava Carson",
      avatar: "/assets/author-photo.jpg"
    },
    featured: false,
    tags: ["personal development", "resilience", "mental health", "growth"]
  },
  {
    id: "5",
    title: "Essential Tools for Remote Work Success in 2024",
    excerpt: "A comprehensive guide to the best apps, tools, and strategies for staying productive while working from anywhere.",
    content: "Remote work has become the new normal for millions of professionals worldwide. Having the right tools and systems in place...",
    category: "technology",
    image: techImage,
    publishDate: "February 20, 2024",
    readTime: "7 min read",
    author: {
      name: "Meshack Isava Carson",
      avatar: "/assets/author-photo.jpg"
    },
    featured: false,
    tags: ["remote work", "productivity", "tools", "technology"]
  },
  {
    id: "6",
    title: "Sustainable Travel: Exploring the World Responsibly",
    excerpt: "Tips and strategies for traveling in a way that minimizes your environmental impact while maximizing meaningful experiences.",
    content: "As travelers, we have a responsibility to protect the beautiful places we visit for future generations...",
    category: "travel",
    image: travelImage,
    publishDate: "February 15, 2024",
    readTime: "9 min read",
    author: {
      name: "Meshack Isava Carson",
      avatar: "/assets/author-photo.jpg"
    },
    featured: false,
    tags: ["sustainable travel", "environment", "responsible tourism", "eco-friendly"]
  }
];

export const getFeaturedPosts = () => blogPosts.filter(post => post.featured);
export const getPostsByCategory = (category: string) => blogPosts.filter(post => post.category === category);
export const getPostById = (id: string) => blogPosts.find(post => post.id === id);