import React, { useState } from 'react';
import { Mail, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // Simulate API call
    setTimeout(() => {
      setIsSubscribed(true);
      toast({
        title: "Successfully subscribed!",
        description: "Thank you for subscribing to our newsletter.",
      });
      setEmail('');
    }, 1000);
  };

  return (
    <section className="bg-gradient-hero text-white py-16 rounded-2xl">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <Mail className="h-12 w-12 mx-auto mb-6 opacity-90" />
          <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-4">
            Stay in the Loop
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Get the latest posts delivered straight to your inbox. No spam, just quality content about technology, travel, and personal growth.
          </p>
          
          {isSubscribed ? (
            <div className="flex items-center justify-center space-x-2 text-green-200">
              <CheckCircle className="h-6 w-6" />
              <span className="text-lg font-medium">Thank you for subscribing!</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60 flex-1"
                required
              />
              <Button
                type="submit"
                className="bg-white text-primary hover:bg-white/90 font-medium px-8"
              >
                Subscribe
              </Button>
            </form>
          )}
          
          <p className="text-sm opacity-75 mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;