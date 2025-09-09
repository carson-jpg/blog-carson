import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <Link to="/" className="font-serif font-bold text-2xl text-primary mb-4 block">
              BlogSpace
            </Link>
            <p className="text-text-secondary mb-4 max-w-md">
              A space for sharing thoughts on technology, travel, lifestyle, and personal growth. 
              Join me on this journey of continuous learning and discovery.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-text-muted hover:text-primary transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-text-muted hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-text-muted hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href="mailto:hello@blogspace.com"
                className="text-text-muted hover:text-primary transition-colors"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-text-primary mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/blog" className="text-text-secondary hover:text-text-primary transition-colors">
                  All Posts
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-text-secondary hover:text-text-primary transition-colors">
                  About Me
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-text-secondary hover:text-text-primary transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <a 
                  href="/rss" 
                  className="text-text-secondary hover:text-text-primary transition-colors"
                >
                  RSS Feed
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-text-primary mb-4">Categories</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/blog?category=technology" className="text-text-secondary hover:text-text-primary transition-colors">
                  Technology
                </Link>
              </li>
              <li>
                <Link to="/blog?category=travel" className="text-text-secondary hover:text-text-primary transition-colors">
                  Travel
                </Link>
              </li>
              <li>
                <Link to="/blog?category=lifestyle" className="text-text-secondary hover:text-text-primary transition-colors">
                  Lifestyle
                </Link>
              </li>
              <li>
                <Link to="/blog?category=personal-growth" className="text-text-secondary hover:text-text-primary transition-colors">
                  Personal Growth
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-text-secondary flex items-center justify-center gap-2">
            © {currentYear} BlogSpace. Made with <Heart className="h-4 w-4 text-secondary" fill="currentColor" /> and lots of coffee.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;