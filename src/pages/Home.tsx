import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Users, Coffee } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PostCard from '@/components/PostCard';
import Newsletter from '@/components/Newsletter';
import { getFeaturedPosts } from '@/data/blogData';
import heroImage from '@/assets/hero-bg.jpg';

const Home = () => {
  const featuredPosts = getFeaturedPosts();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative h-[70vh] flex items-center justify-center text-white overflow-hidden"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-overlay"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="blog-title text-4xl md:text-6xl mb-6 animate-fade-in">
            Welcome to BlogSpace
          </h1>
          <p className="blog-subtitle text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
            A place where technology meets creativity, adventures inspire growth, and every story has the power to transform perspectives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="btn-hero">
              <Link to="/blog">
                Explore Posts
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="btn-secondary-outline">
              <Link to="/about">Learn About Me</Link>
            </Button>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* Stats Section */}
        <section className="py-16 -mt-16 relative z-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center bg-card rounded-xl p-8 shadow-card">
              <BookOpen className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-text-primary mb-2">50+</h3>
              <p className="text-text-secondary">Articles Published</p>
            </div>
            <div className="text-center bg-card rounded-xl p-8 shadow-card">
              <Users className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-text-primary mb-2">10K+</h3>
              <p className="text-text-secondary">Monthly Readers</p>
            </div>
            <div className="text-center bg-card rounded-xl p-8 shadow-card">
              <Coffee className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-text-primary mb-2">1000+</h3>
              <p className="text-text-secondary">Cups of Coffee</p>
            </div>
          </div>
        </section>

        {/* Featured Posts Section */}
        <section className="py-16">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-text-primary mb-4">
              Featured Posts
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Discover the latest insights on technology, travel adventures, lifestyle tips, and personal growth stories.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {featuredPosts.map((post) => (
              <PostCard key={post.id} post={post} featured />
            ))}
          </div>

          <div className="text-center">
            <Button asChild variant="outline" size="lg">
              <Link to="/blog">
                View All Posts
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>

        {/* About Preview Section */}
        <section className="py-16 bg-accent rounded-2xl">
          <div className="max-w-4xl mx-auto px-8 text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-text-primary mb-6">
              Hello, I'm Meshack Isava Carson
            </h2>
            <p className="text-lg text-text-secondary mb-8 leading-relaxed">
              A passionate developer, adventurous traveler, and lifelong learner sharing insights from my journey. 
              I believe in the power of technology to solve problems and stories to inspire change.
            </p>
            <Button asChild variant="default" size="lg">
              <Link to="/about">
                More About Me
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-16">
          <Newsletter />
        </section>
      </div>
    </div>
  );
};

export default Home;