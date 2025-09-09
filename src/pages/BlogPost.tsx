import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, ArrowRight, Share2, BookmarkPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getPostById, blogPosts } from '@/data/blogData';
import { useToast } from '@/hooks/use-toast';

const BlogPost = () => {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const post = getPostById(id || '');

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const currentIndex = blogPosts.findIndex(p => p.id === post.id);
  const previousPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Link copied!",
        description: "The post link has been copied to your clipboard.",
      });
    }
  };

  const handleBookmark = () => {
    toast({
      title: "Bookmarked!",
      description: "This post has been added to your reading list.",
    });
  };

  const categoryColors = {
    travel: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300',
    technology: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
    lifestyle: 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300',
    'personal-growth': 'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300'
  };

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <div className="mb-8">
          <Button asChild variant="ghost" className="mb-4">
            <Link to="/blog">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Blog
            </Link>
          </Button>
        </div>

        {/* Article Header */}
        <article className="max-w-4xl mx-auto">
          <header className="mb-8">
            {/* Category Badge */}
            <div className="mb-4">
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${categoryColors[post.category]}`}>
                {post.category.replace('-', ' ')}
              </span>
            </div>

            {/* Title */}
            <h1 className="blog-title text-3xl md:text-4xl lg:text-5xl mb-6 text-text-primary">
              {post.title}
            </h1>

            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-6 text-text-muted mb-6">
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                <span>{post.publishDate}</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                <span>{post.readTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline" onClick={handleShare}>
                  <Share2 className="h-4 w-4 mr-1" />
                  Share
                </Button>
                <Button size="sm" variant="outline" onClick={handleBookmark}>
                  <BookmarkPlus className="h-4 w-4 mr-1" />
                  Save
                </Button>
              </div>
            </div>

            {/* Author */}
            <div className="flex items-center mb-8">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="h-12 w-12 rounded-full mr-4"
              />
              <div>
                <p className="font-semibold text-text-primary">{post.author.name}</p>
                <p className="text-sm text-text-secondary">Author & Developer</p>
              </div>
            </div>

            {/* Featured Image */}
            <div className="mb-8">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-64 md:h-96 object-cover rounded-2xl"
              />
            </div>
          </header>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-xl text-text-secondary leading-relaxed mb-8">
              {post.excerpt}
            </p>
            
            <div className="blog-content text-text-primary space-y-6">
              {/* This would normally be the full article content */}
              <p>
                {post.content}
              </p>
              
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
              
              <h2 className="text-2xl font-serif font-semibold text-text-primary mt-8 mb-4">
                Key Takeaways
              </h2>
              
              <p>
                Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
              </p>
              
              <p>
                Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.
              </p>
            </div>
          </div>

          {/* Tags */}
          <div className="mb-12">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-accent text-accent-foreground rounded-full text-sm font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="border-t border-border pt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Previous Post */}
              {previousPost && (
                <Link
                  to={`/blog/${previousPost.id}`}
                  className="group p-6 bg-card rounded-xl border border-border hover:shadow-hover transition-shadow"
                >
                  <div className="flex items-start space-x-4">
                    <ArrowLeft className="h-5 w-5 text-text-muted mt-1 group-hover:text-primary transition-colors" />
                    <div>
                      <p className="text-sm text-text-muted mb-2">Previous Post</p>
                      <h4 className="font-semibold text-text-primary group-hover:text-primary transition-colors">
                        {previousPost.title}
                      </h4>
                    </div>
                  </div>
                </Link>
              )}

              {/* Next Post */}
              {nextPost && (
                <Link
                  to={`/blog/${nextPost.id}`}
                  className="group p-6 bg-card rounded-xl border border-border hover:shadow-hover transition-shadow md:text-right"
                >
                  <div className="flex items-start space-x-4 md:flex-row-reverse md:space-x-reverse">
                    <ArrowRight className="h-5 w-5 text-text-muted mt-1 group-hover:text-primary transition-colors" />
                    <div>
                      <p className="text-sm text-text-muted mb-2">Next Post</p>
                      <h4 className="font-semibold text-text-primary group-hover:text-primary transition-colors">
                        {nextPost.title}
                      </h4>
                    </div>
                  </div>
                </Link>
              )}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

export default BlogPost;