import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { BlogPost } from '@/data/blogData';

interface PostCardProps {
  post: BlogPost;
  featured?: boolean;
}

const PostCard: React.FC<PostCardProps> = ({ post, featured = false }) => {
  const categoryColors = {
    travel: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
    technology: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
    lifestyle: 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300',
    'personal-growth': 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300'
  };

  return (
    <article className={`blog-card group ${featured ? 'md:col-span-2 md:row-span-2' : ''}`}>
      <div className="relative overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className={`w-full object-cover transition-transform duration-300 group-hover:scale-105 ${
            featured ? 'h-64 md:h-80' : 'h-48'
          }`}
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${categoryColors[post.category]}`}>
            {post.category.replace('-', ' ')}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center text-sm text-text-muted mb-3">
          <Calendar className="h-4 w-4 mr-1" />
          <span className="mr-4">{post.publishDate}</span>
          <Clock className="h-4 w-4 mr-1" />
          <span>{post.readTime}</span>
        </div>
        
        <h3 className={`font-serif font-semibold mb-3 text-text-primary group-hover:text-primary transition-colors ${
          featured ? 'text-xl md:text-2xl' : 'text-lg'
        }`}>
          {post.title}
        </h3>
        
        <p className={`text-text-secondary mb-4 leading-relaxed ${
          featured ? 'text-base' : 'text-sm'
        }`}>
          {post.excerpt}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="h-8 w-8 rounded-full mr-3"
            />
            <span className="text-sm font-medium text-text-secondary">
              {post.author.name}
            </span>
          </div>
          
          <Link
            to={`/blog/${post.id}`}
            className="inline-flex items-center text-primary hover:text-primary-dark font-medium text-sm transition-colors group"
          >
            Read More
            <ArrowRight className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default PostCard;